// Style your components here
import styled from 'styled-components'

export const GenerateButton = styled.button`
  color: #ffffff;
  background-color: #0b69ff;
  padding: 5px;
  font-size: 24px;
  margin-left: 3px;
  margin-right: 3px;
  border-radius: 5px;
`
export const MemeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
`

export const MemeImg = styled.div`
  position: relative;
  background-image: url(${props => props.imgUrl});
  background-size: cover;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const TopText = styled.p`
  position: absolute;
  top: 10px;
  color: white;
  font-weight: bold;
  font-size: ${props => props.fontSize}px;
`

export const BottomText = styled.p`
  position: absolute;
  bottom: 10px;
  color: white;
  font-weight: bold;
  font-size: ${props => props.fontSize}px;
`

export const Input = styled.input`
  padding: 8px;
  font-size: 14px;
`
export const Label = styled.label`
  font-weight: bold;
  font-size: 14px;
`

export const Select = styled.select`
  padding: 8px;
  font-size: 14px;
`
