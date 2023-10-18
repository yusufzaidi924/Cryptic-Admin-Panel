// Chakra imports
import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  Text,
  useColorModeValue
} from '@chakra-ui/react'
import Card from 'components/card/Card.js'
import { BACKEND_URL } from 'config'
import React from 'react'
import Notify from 'utils/notify'

export default function Banner (props) {
  const { banner, user, onUpdateStatus } = props
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue('secondaryGray.900', 'white')
  const textColorSecondary = 'gray.400'
  const borderColor = useColorModeValue(
    'white !important',
    '#111C44 !important'
  )

  return (
    <Card mb={{ base: '0px', lg: '20px' }} align='center'>
      <Box
        bg={`url(${banner})`}
        bgSize='cover'
        borderRadius='16px'
        h='131px'
        w='100%'
      />
      <Avatar
        mx='auto'
        src={user.selfie}
        h='87px'
        w='87px'
        mt='-43px'
        border='4px solid'
        borderColor={borderColor}
      />
      <Text color={textColorPrimary} fontWeight='bold' fontSize='xl' mt='10px'>
        {user.username} ({user.first_name} {user.last_name} )
      </Text>
      <Text color={textColorSecondary} fontSize='sm'>
        {user.email}
      </Text>
      <Text color={textColorSecondary} fontSize='sm'>
        {user.phone}
      </Text>
      <Flex w='max-content' pl='10' mt='26px'>
        <Flex mx='auto' me='60px' align='center'>
          <Text color={textColorPrimary} fontSize='md' fontWeight='700'>
            Address:
          </Text>
          <Text color={textColorSecondary} fontSize='sm' fontWeight='400'>
            &nbsp;{user.street} {user.city} {user.state}, {user.zipcode}
          </Text>
        </Flex>
      </Flex>
      <Flex w='max-content' pl='10'>
        <Flex mx='auto' me='60px' align='center'>
          <Text color={textColorPrimary} fontSize='md' fontWeight='700'>
            Birthday:
          </Text>
          <Text color={textColorSecondary} fontSize='sm' fontWeight='400'>
            &nbsp;{user.birthday}
          </Text>
        </Flex>
      </Flex>{' '}
      <Flex w='max-content' pl='10'>
        <Flex mx='auto' me='60px' align='center'>
          <Text color={textColorPrimary} fontSize='md' fontWeight='700'>
            License:
          </Text>
          <Text color={textColorSecondary} fontSize='sm' fontWeight='400'>
            &nbsp;{user.licenseState} {user.licenseNumber}
          </Text>
        </Flex>
      </Flex>
      {user.status == 0 && (
        <Badge mx={10} mt={3} variant='outline' colorScheme='purple'>
          NEW ACCOUNT
        </Badge>
      )}
      {user.status == 2 && (
        <Badge mx={10} mt={3} variant='outline' colorScheme='green'>
          APPROVED
        </Badge>
      )}
      {user.status == -1 && (
        <Badge mx={10} mt={3} variant='outline' colorScheme='red'>
          REJECTED
        </Badge>
      )}
      {user.status == 1 && (
        <Flex align='center' mx='auto' flex={1} flexDirection='row'>
          <Button
            variant='brand'
            size='sm'
            onClick={() => onUpdateStatus(user.id, 2)}
          >
            ACCEPT
          </Button>
          <Button
            size='sm'
            ml='2'
            colorScheme='red'
            variant='outline'
            onClick={() => onUpdateStatus(user.id, -1)}
          >
            REJECT
          </Button>
        </Flex>
      )}
    </Card>
  )
}
