// Write your code here
import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DeastinationSearch extends Component {
  // eslint-disable-next-line
  state = {searchedKeys: ''}

  searchItems = event => {
    const typedKeys = event.target.value
    this.setState({searchedKeys: typedKeys})
  }

  render() {
    const {destinationsList} = this.props
    console.log(destinationsList)
    const {searchedKeys} = this.state
    // eslint-disable-next-line
    const filteredList = destinationsList.filter(eachItem =>
      eachItem.name.toLowerCase().includes(searchedKeys.toLowerCase()),
    )
    return (
      <div className="container">
        <h1 className="main-heading">Destination Search</h1>
        <div className="input-container">
          <input
            type="search"
            placeholder="Search"
            onChange={this.searchItems}
            className="search-bar"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            className="search-icon"
            alt="search-icon"
          />
        </div>
        <ul className="destination-container">
          {filteredList.map(eachItem => (
            <DestinationItem eachItem={eachItem} />
          ))}
        </ul>
      </div>
    )
  }
}
export default DeastinationSearch
