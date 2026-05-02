import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    inputName: '',
    password: '',
    isErr: false,
    errMgs: '',
  }

  handleInputName = e => {
    this.setState({
      inputName: e.target.value,
    })
  }

  handlePassword = e => {
    this.setState({
      password: e.target.value,
    })
  }

  onFormSubmit = async e => {
    e.preventDefault()
    const {inputName, password} = this.state
    const postValue = {username: inputName, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(postValue),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    if (response.ok) {
      const data = await response.json()
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      const data = await response.json()
      const {history} = this.props
      history.replace('/login')
      this.setState({
        isErr: true,
        errMgs: data.error_msg,
      })
    }
  }

  render() {
    const {inputName, password, isErr, errMgs} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-main-container">
        <div className="form-container">
          <img
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
          <form onSubmit={this.onFormSubmit} className="form-element">
            <label htmlFor="username">USERNAME</label>
            <input
              onChange={this.handleInputName}
              id="username"
              type="text"
              placeholder="Username"
              value={inputName}
            />
            <label htmlFor="password">PASSWORD</label>
            <input
              onChange={this.handlePassword}
              id="password"
              type="password"
              placeholder="Password"
              value={password}
            />
            <button type="submit">Login</button>
          </form>
          <p className="error-mgs">{isErr && errMgs}</p>
        </div>
      </div>
    )
  }
}

export default Login
