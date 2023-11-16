/* eslint-disable */
import {
  Flex,
  Progress,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Button,
  Badge,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useColorModeValue,
  useDisclosure,
  Link,
  Icon,
  Image,
  Box
} from '@chakra-ui/react'
// Custom components
import Card from 'components/card/Card'
import { AndroidLogo, AppleLogo, WindowsLogo } from 'components/icons/Icons'
import Menu from 'components/menu/MainMenu'
import { useHistory } from 'react-router-dom'

import React, { useMemo } from 'react'
import {
  useGlobalFilter,
  usePagination,
  useSortBy,
  useTable
} from 'react-table'
import { MdDetails } from 'react-icons/md'
import { BACKEND_URL } from 'config'

export default function UserListTable(props) {
  const { columnsData, tableData, onUpdateStatus } = props

  const columns = useMemo(() => columnsData, [columnsData])
  const data = useMemo(() => tableData, [tableData])
  const history = useHistory()
  const tableInstance = useTable(
    {
      columns,
      data
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  )

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    initialState
  } = tableInstance
  initialState.pageSize = 11

  const textColor = useColorModeValue('secondaryGray.900', 'white')
  const iconColor = useColorModeValue('secondaryGray.500', 'white')
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.100')

  const { isOpen, onOpen, onClose } = useDisclosure()
  const [scrollBehavior, setScrollBehavior] = React.useState('inside')

  function onTapRow(data) {
    // onOpen();
    const { id } = data
    history.push(`/admin/profile/${id}`)
  }
  return (
    <Card
      direction='column'
      w='100%'
      px='0px'
      overflowX={{ sm: 'scroll', lg: 'hidden' }}
    >
      <Flex px='25px' justify='space-between' mb='20px' align='center'>
        <Text
          color={textColor}
          fontSize='22px'
          fontWeight='700'
          lineHeight='100%'
        >
          Users Table
        </Text>
        <Menu />
      </Flex>
      <Table {...getTableProps()} variant='simple' color='gray.500' mb='24px'>
        <Thead>
          {headerGroups.map((headerGroup, index) => (
            <Tr {...headerGroup.getHeaderGroupProps()} key={index}>
              {headerGroup.headers.map((column, index) => (
                <Th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  pe='10px'
                  key={index}
                  borderColor={borderColor}
                >
                  <Flex
                    justify='space-between'
                    align='center'
                    fontSize={{ sm: '10px', lg: '12px' }}
                    color='gray.400'
                  >
                    {column.render('Header')}
                  </Flex>
                </Th>
              ))}
            </Tr>
          ))}
        </Thead>
        <Tbody {...getTableBodyProps()}>
          {page.map((row, index) => {
            prepareRow(row)
            return (
              <Tr {...row.getRowProps()} key={index}>
                {row.cells.map((cell, index) => {
                  let data = ''
                  if (cell.column.Header === 'ID') {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    )
                  } else if (cell.column.Header === 'USERNAME') {
                    data = (
                      <Text
                        color='brand.500'
                        fontSize='sm'
                        fontWeight='700'
                        onClick={() => {
                          onTapRow(row.original)
                        }}
                      >
                        {cell.value}
                      </Text>
                    )
                  } else if (cell.column.Header === 'PHONE') {
                    console.log(cell)
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    )
                  } else if (cell.column.Header === 'FRONTID') {
                    data = (
                      <Image
                        borderRadius='md'
                        boxSize='50px'
                        objectFit='cover'
                        src={`${BACKEND_URL}/${cell.value}`}
                      />
                    )
                  } else if (cell.column.Header === 'BACKID') {
                    data = (
                      <Image
                        borderRadius='md'
                        boxSize='50px'
                        objectFit='cover'
                        src={`${BACKEND_URL}/${cell.value}`}
                      />
                    )
                  } else if (cell.column.Header === 'SELFIE') {
                    data = (
                      <Image
                        borderRadius='md'
                        boxSize='50px'
                        objectFit='cover'
                        src={`${BACKEND_URL}/${cell.value}`}
                      />
                    )
                  } else if (cell.column.Header === 'ACTION') {
                    console.log('*****************', row.original['id'])
                    switch (cell.value) {
                      case -1: // DELETED
                        data = (
                          <Flex align='center'>
                            <Badge variant='outline' colorScheme='red'>
                              DELETED
                            </Badge>
                          </Flex>
                        )
                        break
                      case -2: // SUSPENDED
                        data = (
                          <Flex align='center'>
                            <Badge variant='outline' colorScheme='red'>
                              SUSPENDED
                            </Badge>
                          </Flex>
                        )
                        break
                      case 0: // NEW CREATED
                        data = (
                          <Flex align='center'>
                            <Badge variant='outline' colorScheme='purple'>
                              NEW ACCOUNT
                            </Badge>
                          </Flex>
                        )
                        break
                      case 1: // PENDING
                        data = (
                          <Flex align='center'>
                            <Button
                              variant='brand'
                              size='sm'
                              onClick={() =>
                                onUpdateStatus(row.original['id'], 2)
                              }
                            >
                              ACCEPT
                            </Button>
                            <Button
                              size='sm'
                              ml='2'
                              colorScheme='red'
                              variant='outline'
                              onClick={() =>
                                onUpdateStatus(row.original['id'], -3)
                              }
                            >
                              REJECT
                            </Button>
                          </Flex>
                        )
                        break

                      case -3: // Rejected
                        data = (
                          <Flex align='center'>
                            <Badge variant='outline' colorScheme='red'>
                              REJECTED
                            </Badge>
                          </Flex>
                        )
                        break

                      case 2: // APPROVED
                        data = (
                          <Flex align='center'>
                            <Badge variant='outline' colorScheme='green'>
                              APPROVED
                            </Badge>
                          </Flex>
                        )
                        break

                      default:
                        break
                    }
                  } else if (cell.column.Header === 'DETAIL') {
                    data = (
                      <Button
                        variant='outline'
                        size='sm'
                        colorScheme='red'
                        onClick={() => onTapRow(row.original)}
                      >
                        Detail
                      </Button>
                    )
                  }
                  return (
                    <Td
                      {...cell.getCellProps()}
                      key={index}
                      fontSize={{ sm: '14px' }}
                      minW={{ sm: '150px', md: '200px', lg: 'auto' }}
                      borderColor='transparent'
                    >
                      {data}
                    </Td>
                  )
                })}
              </Tr>
            )
          })}
        </Tbody>
      </Table>

      <Modal onClose={onClose} isOpen={isOpen} scrollBehavior={scrollBehavior}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>User Detail</ModalHeader>
          <ModalCloseButton />
          <ModalBody />

          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Card>
  )
}
