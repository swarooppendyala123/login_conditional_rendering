import {Component} from 'react'
import './index.css'
import Message from '../Message'
import Login from '../Login'
import Logout from '../Logout'

class Home extends Component {
  state = {isLoggedIn: false}

  onLogin = () => {
    this.setState({isLoggedIn: true})
  }

  onLogout = () => {
    this.setState({isLoggedIn: false})
  }

  render() {
    const {isLoggedIn} = this.state
    return (
      <div className="main-conatiner">
        <div className="card">
          {!isLoggedIn && <Message msg="Please Login" />}
          {!isLoggedIn && <Login onLogin={this.onLogin} />}
          {isLoggedIn && <Message msg="Welcome User" />}
          {isLoggedIn && <Logout onLogout={this.onLogout} />}
        </div>
      </div>
    )
  }
}

export default Home
