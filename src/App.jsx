import styled from 'styled-components';
import {FaTwitter, FaFacebookF, FaInstagram} from 'react-icons/fa';
import React from 'react';

function App() {

  return (
    <>
      <Main>
        <Title>
          PING.
        </Title>
        <SecondTitle>
          We are launching <span> soon!</span>
        </SecondTitle>
        <Paragraph>
          Subscribe and get notified
        </Paragraph>
        <Div>
          <Input type='search' placeholder='       Your email address...'></Input>
          <Button>Notify Me</Button>
        </Div>
        <Icon>
          <FaFacebookF/>
          <FaTwitter/>
          <FaInstagram/>
        </Icon>
        <Footer>
          <p>© Copyright Ping. All rights reserved.</p>
        </Footer>
      </Main>
   

    </>
  )
}

export default App


const Main = styled.div`
width: 612px;
height: 650px;
margin-left: 27%;
margin-top: 50px;
`

const Title = styled.h1`
margin-left: 40%;
height: 10px;
  
`


const SecondTitle = styled.h2`
width: 712px;
height: 40px;
font-weight: 300;
font-size: 48px;
line-height: 125%;
color: #969696;
margin-left: 10%;
span {
  color: #15202A;
  font-weight: 600;
}  
`

const Paragraph = styled.p`
  width: 712px;
  height: 25px;
  font-weight: 300;
  font-size: 20px;
  line-height: 125%;
  letter-spacing: 0px;
  color: #15202A;
  margin-left: 30%;
`

const Div = styled.div`
  display: flex;
`
const Input = styled.input`
  width: 421px;
  height: 56px;
  border-radius: 28px;
  border: 0.5px solid #4C7BF3;
  font-size: 16px;
  color: #C2D3FF;

`

const Button = styled.button`
  width: 200px;
  height: 56px;
  border-radius: 28px;
  background-color: #4C7BF3;
  color: #FFFFFF;
  font-weight: 600;
  font-size: 18px;
  line-height: 125%;
  letter-spacing: 0px;
  border: 1px solid #4C7BF3;
  margin-left: 3%;

  &:hover {
    background-color: #7da0f9;
    cursor: pointer;
  }

`

const Icon = styled.div`
width: 125px;
height: 31px;
margin-left: 40%;
margin-top: 60%;
font-size: 24px;
color: #4C7BF3;

&:hover {
  cursor: pointer;
}

`
const Footer = styled.p`
  width: 203px;
  height: 15px;
  font-weight: 300;
  font-style: light;
  font-size: 12px;
  line-height: 125%;
  letter-spacing: 0px;
  margin-left: 30%;
  color: #969696;

`


