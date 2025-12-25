import {Component} from 'react'

import {
  GenerateButton,
  MemeContainer,
  FormContainer,
  MemeImg,
  TopText,
  BottomText,
  Label,
  Input,
  Select,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]

class MemeGenerator extends Component {
  state = {
    imgUrl: '',
    topText: '',
    bottomText: '',
    fontSize: fontSizesOptionsList[0].optionId,
    isMemeGenerated: false,
    finalImageUrl: '',
  }

  onChangeImgUrl = event => {
    this.setState({imgUrl: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangefontSize = event => {
    this.setState({
      fontSize: event.target.value,
    })
  }

  onClickOnGenerate = event => {
    event.preventDefault()
    const {imgUrl, topText, bottomText} = this.state
    const givenImgUrl =
      'https://assets.ccbp.in/frontend/react-js/nature-img.png'
    const finalImage = imgUrl.trim() === '' ? givenImgUrl : imgUrl
    if (
      imgUrl.trim() !== '' &&
      topText.trim() !== '' &&
      bottomText.trim() !== ''
    ) {
      this.setState({isMemeGenerated: true, finalImageUrl: finalImage})
    }
  }

  render() {
    const {
      finalImageUrl,
      imgUrl,
      topText,
      bottomText,
      fontSize,
      isMemeGenerated,
    } = this.state
    return (
      <MemeContainer>
        <div className="inputs-con">
          <h1 className="heading">Meme Generator</h1>
          <FormContainer onSubmit={this.onClickOnGenerate}>
            <label htmlFor="img">Image URL</label>
            <Input
              type="text"
              id="img"
              value={imgUrl}
              placeholder="Enter the Image URL"
              onChange={this.onChangeImgUrl}
            />

            <label htmlFor="top">Top Text</label>
            <Input
              type="text"
              id="top"
              value={topText}
              onChange={this.onChangeTopText}
              placeholder="Enter the Top Text"
            />

            <label htmlFor="bottom">Bottom Text</label>
            <Input
              type="text"
              id="bottom"
              value={bottomText}
              onChange={this.onChangeBottomText}
              placeholder="Enter the Bottom Text"
            />

            <Label htmlFor="font-size">Font Size</Label>
            <Select
              value={fontSize}
              id="font-size"
              onChange={this.onChangefontSize}
            >
              {fontSizesOptionsList.map(eachOption => (
                <option key={eachOption.optionId} value={eachOption.optionId}>
                  {eachOption.displayText}
                </option>
              ))}
            </Select>
            <GenerateButton type="submit" data-testid="testid">
              Generate
            </GenerateButton>
          </FormContainer>
        </div>
        {isMemeGenerated && (
          <MemeImg imgUrl={finalImageUrl} data-testid="meme">
            <TopText fontSize={fontSize}>{topText}</TopText>
            <BottomText fontSize={fontSize}>{bottomText}</BottomText>
          </MemeImg>
        )}
      </MemeContainer>
    )
  }
}

export default MemeGenerator
