// Chakra imports
import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  SimpleGrid,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
import { BACKEND_URL } from "config";
import React from "react";
// Assets
import { MdUpload } from "react-icons/md";
import Dropzone from "views/admin/profile/components/Dropzone";
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'


export default function IDPhoto(props) {
  const { frontID, backID, ...rest } = props;
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const brandColor = useColorModeValue("brand.500", "white");
  const textColorSecondary = "gray.400";
  return (
    <Card {...rest} mb="20px" align="center" p="20px">
      <SimpleGrid columns={2} spacing={10}>
        <Card>
          <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl">
            FRONT ID
          </Text>
          <Zoom>
            <Image
              borderRadius="md"
              objectFit="contain"
              src={`${BACKEND_URL}/${frontID}`}
              alt="Front"
            />
          </Zoom>
        </Card>
        <Card>
          <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl">
            BACK ID
          </Text>
          <Zoom>
            <Image
              borderRadius="md"
              objectFit="contain"
              src={`${BACKEND_URL}/${backID}`}
              alt="Front"
            />
          </Zoom>
        </Card>
      </SimpleGrid>
    </Card>
  );
}
