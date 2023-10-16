// Chakra imports
import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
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
      <Flex h="100%" direction={{ base: "column", "2xl": "row" }}>
        <Card {...rest} mb="20px" align="center">
          <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl">
            FRONT ID
          </Text>
          <Image src={frontID} alt="Front" />
        </Card>
        <Flex direction="column" pe="44px">
          <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl">
            BACK ID
          </Text>
          <Image src={backID} alt="Back" />
        </Flex>
      </Flex>
    </Card>
  );
}
