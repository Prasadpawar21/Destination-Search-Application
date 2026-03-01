// Write your code here
import {Component} from 'react'
import './index.css'

class DestinationItem extends Component {
  render() {
    const {eachItem} = this.props
    // eslint-disable-next-line
    const {id, imgUrl, name} = eachItem

    return (
      <li key={id} className="listItme">
        <img src={imgUrl} alt={name} className="image" />
        <h1 className="heading">{name}</h1>
      </li>
    )
  }
}

export default DestinationItem
