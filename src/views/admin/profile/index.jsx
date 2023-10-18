/*!
  _   _  ___  ____  ___ ________  _   _   _   _ ___   
 | | | |/ _ \|  _ \|_ _|__  / _ \| \ | | | | | |_ _| 
 | |_| | | | | |_) || |  / / | | |  \| | | | | || | 
 |  _  | |_| |  _ < | | / /| |_| | |\  | | |_| || |
 |_| |_|\___/|_| \_\___/____\___/|_| \_|  \___/|___|
                                                                                                                                                                                                                                                                                                                                       
=========================================================
* Horizon UI - v1.1.0
=========================================================

* Product Page: https://www.horizon-ui.com/
* Copyright 2023 Horizon UI (https://www.horizon-ui.com/)

* Designed and Coded by Simmmple

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/

// Chakra imports
import { Box, Grid } from '@chakra-ui/react'

// Custom components
import Banner from 'views/admin/profile/components/Banner'
import General from 'views/admin/profile/components/General'
import Notifications from 'views/admin/profile/components/Notifications'
import Projects from 'views/admin/profile/components/Projects'
import Storage from 'views/admin/profile/components/Storage'
import Upload from 'views/admin/profile/components/Upload'

// Assets
import banner from 'assets/img/auth/banner.png'
import avatar from 'assets/img/avatars/avatar4.png'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import { BACKEND_URL } from 'config'
import Notify from 'utils/notify'
import Selfie from './components/Selfie'
import IDPhoto from './components/IDPhoto'

export default function Overview () {
  const { id } = useParams()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    fetchUserData()
  }, [])
  const profileAvatar =
    userData != null && userData.selfie != null ? userData.selfie : avatar

  function fetchUserData () {
    fetch(`${BACKEND_URL}/users/${id}`)
      .then(response => {
        return response.json()
      })
      .then(data => {
        console.log('UPDATE STATUS RES: ', data)
        setUserData(data.data)
      })
      .catch(error => {
        console.error('Error updating user status:', error)
        Notify.error(`Error updating user status: ${error}`)
      })
  }

  /*************************
   * Update User Status
   */
  function onUpdateStatus (uid, status) {
    console.log('=================******===========')
    console.log(uid)
    console.log(status)
    fetch(`${BACKEND_URL}/updateUserStatus/${uid}`, {
      method: 'PUT', // or 'PATCH'
      body: JSON.stringify({ status: status }),
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        console.log('UPDATE STATUS RES: ', data)
        fetchUserData()
        // handle successful response
        Notify.success('Update user status successfully!')
      })
      .catch(error => {
        console.error('Error updating user status:', error)
        Notify.error(`Error updating user status: ${error}`)
      })
  }

  return (
    <>
      {userData ? (
        <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
          {/* Main Fields */}
          <Grid
            templateColumns={{ base: '1fr', lg: '1.34fr 1fr 1.62fr' }}
            templateRows={{ base: 'repeat(3, 1fr)', lg: '1fr' }}
            gap={{ base: '20px', xl: '20px' }}
          >
            <Banner
              gridArea='1 / 1 / 2 / 2'
              banner={banner}
              user={userData}
              onUpdateStatus={onUpdateStatus}
            />
            <Selfie
              gridArea={{ base: '2 / 1 / 3 / 2', lg: '1 / 2 / 2 / 3' }}
              src={userData.selfie}
            />
            <IDPhoto
              gridArea={{ base: '2 / 1 / 3 / 2', lg: '1 / 3 / 2 / 4' }}
              minH={{ base: 'auto', lg: '420px', '2xl': '365px' }}
              pe='20px'
              pb={{ base: '100px', lg: '20px' }}
              frontID={userData.frontID}
              backID={userData.backID}
            />
          </Grid>
          {/* <Grid
        mb='20px'
        templateColumns={{
          base: "1fr",
          lg: "repeat(2, 1fr)",
          "2xl": "1.34fr 1.62fr 1fr",
        }}
        templateRows={{
          base: "1fr",
          lg: "repeat(2, 1fr)",
          "2xl": "1fr",
        }}
        gap={{ base: "20px", xl: "20px" }}>
        <Projects
          gridArea='1 / 2 / 2 / 2'
          banner={banner}
          avatar={avatar}
          name='Adela Parkson'
          job='Product Designer'
          posts='17'
          followers='9.7k'
          following='274'
        />
        <General
          gridArea={{ base: "2 / 1 / 3 / 2", lg: "1 / 2 / 2 / 3" }}
          minH='365px'
          pe='20px'
        />
        <Notifications
          used={25.6}
          total={50}
          gridArea={{
            base: "3 / 1 / 4 / 2",
            lg: "2 / 1 / 3 / 3",
            "2xl": "1 / 3 / 2 / 4",
          }}
        />
      </Grid> */}
        </Box>
      ) : (
        <div></div>
      )}
    </>
  )
}
