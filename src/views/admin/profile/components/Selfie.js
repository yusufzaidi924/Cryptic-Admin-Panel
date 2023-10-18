// Chakra imports
import {
  Box,
  Flex,
  Icon,
  Image,
  Progress,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
import IconBox from "components/icons/IconBox";
import Menu from "components/menu/MainMenu";
import { BACKEND_URL } from "config";
import React from "react";
// Assets
import { MdOutlineImage } from "react-icons/md";

import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'


export default function Selfie(props) {
  const { src } = props;
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const brandColor = useColorModeValue("brand.500", "white");
  const textColorSecondary = "gray.400";
  const box = useColorModeValue("secondaryGray.300", "whiteAlpha.100");
  return (
    <Card mb={{ base: "0px", lg: "20px" }} align="center">
      <Text color={textColorPrimary} fontWeight="bold" fontSize="2xl" mt="10px">
        SELFIE
      </Text>

      {src != null
        ?
        <Zoom>
          <Image
            borderRadius="md"
            objectFit="contain"
            src={`${BACKEND_URL}/${src}`}
            alt="Selfie"
          />
        </Zoom>
        
        : <IconBox
            mx="auto"
            my="auto"
            h="100px"
            w="100px"
            icon={
              <Icon as={MdOutlineImage} color={brandColor} h="46px" w="46px" />
            }
            bg={box}
          />}
    </Card>
  );
}
