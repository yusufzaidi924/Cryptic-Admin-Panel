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
import { Box, SimpleGrid } from "@chakra-ui/react";
import UserListTable from "views/admin/users/components/UserListTable";
import { columnsDataDevelopment } from "views/admin/users/variables/columnsData";
import tableDataDevelopment from "views/admin/users/variables/tableDataDevelopment.json";
import React, { useState, useEffect } from "react";
import { BACKEND_URL } from "config";
import Notify from "utils/notify";
export default function Settings() {
  // Chakra Color Mode
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  /***********************
   * Get User List
   */
  function fetchUsers() {
    try {
      fetch(`${BACKEND_URL}/getUsers`)
        .then(response => {
          return response.json();
        })
        .then(data => {
          console.log("--------- FETECH USER LIST----------");
          console.log(data.data);
          setData(data.data);
        });
    } catch (error) {
      Notify.error("Faild to fetch data. Please check your connection!");
    }
  }

  /*************************
   * Update User Status
   */
  function onUpdateStatus(uid, status) {
    console.log("=================******===========");
    console.log(uid);
    console.log(status);
    fetch(`${BACKEND_URL}/updateUserStatus/${uid}`, {
      method: "PUT", // or 'PATCH'
      body: JSON.stringify({ status: status }),
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then(data => {
        console.log("UPDATE STATUS RES: ", data);
        fetchUsers();
        // handle successful response
        Notify.success("Update user status successfully!");
      })
      .catch(error => {
        console.error("Error updating user status:", error);
        Notify.error(`Error updating user status: ${error}`);
      });
  }

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <UserListTable
        columnsData={columnsDataDevelopment}
        tableData={data}
        onUpdateStatus={onUpdateStatus}
      />
    </Box>
  );
}
