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
          <Image
            borderRadius="md"
            objectFit="contain"
            src={`${BACKEND_URL}/${frontID}`}
            alt="Front"
          />
        </Card>
        <Card>
          <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl">
            BACK ID
          </Text>
          <Image
            borderRadius="md"
            objectFit="contain"
            src={`${BACKEND_URL}/${backID}`}
            alt="Front"
          />
        </Card>
      </SimpleGrid>
    </Card>
  );
}
