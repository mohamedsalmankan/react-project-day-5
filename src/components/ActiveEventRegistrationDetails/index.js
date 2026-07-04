// Write your code here
import './index.css'
import {Component} from 'react'

class ActiveEventRegistration extends Component {
  renderRegister = () => {
    return (
      <div className="register">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
          className="register-img"
          alt="registered"
        />
        <h1 className="para">You have already registered for the event</h1>
      </div>
    )
  }

  renderYetToRegister = () => {
    return (
      <div className="register">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
          className="yet-register-img"
          alt="yet to register"
        />
        <p className="para">
          A live performance brings so much to your relationship with dance.
          Seeing dance live can often make you fall totally in love with this
          beautiful art form.
        </p>
        <button type="button" className="btnn">
          Register Here
        </button>
      </div>
    )
  }

  renderClosed = () => {
    return (
      <div className="register">
        <img
          src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
          className="registrations-img"
          alt="registrations closed"
        />
        <h1>Registrations Are Closed Now!</h1>
        <p className="para">
          Stay tuned. We will reopen the registrations soon!
        </p>
      </div>
    )
  }

  renderDefault = () => {
    const {isActiveListenerStatus} = this.props
    return (
      <div>
        <p className="textCenter">{isActiveListenerStatus}</p>
      </div>
    )
  }

  render() {
    const {isActiveListenerStatus} = this.props

    switch (isActiveListenerStatus) {
      case 'REGISTERED':
        return this.renderRegister()

      case 'YET_TO_REGISTER':
        return this.renderYetToRegister()

      case 'REGISTRATIONS_CLOSED':
        return this.renderClosed()

      default:
        return this.renderDefault()
    }
  }
}

export default ActiveEventRegistration
