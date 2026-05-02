import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoSearchOutline} from 'react-icons/io5'
import Header from '../Header'
import JobItems from '../JobItems'
import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Jobs extends Component {
  state = {
    jobList: [],
    employeeType: [],
    minimumPackage: '',
    currentStatus: apiStatus.initial,
    searchValue: '',
    profileData: {},
    isErr: false,
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  handleLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  handleEmploymentTypeChange = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      if (checked) {
        return {employeeType: [...prevState.employeeType, value]}
      }
      return {
        employeeType: prevState.employeeType.filter(type => type !== value),
      }
    }, this.getJobs)
  }

  onLoading = () => (
    <div data-testid="loader" className="loading-container">
      <Loader />
    </div>
  )

  handleSearch = e => {
    const {jobList} = this.state
    const jobValue = e.target.value
    this.setState({searchValue: e.target.value})
    const filteredList = jobList.filter(
      job =>
        job.employeeType.toLowerCase().includes(jobValue.toLowerCase()) ||
        job.title.toLowerCase().includes(jobValue.toLowerCase()),
    )
    this.setState({
      jobList: filteredList,
    })
  }

  onSuccess = () => {
    const {jobList, searchValue} = this.state
    return jobList.length ? (
      <div className="jobs-list">
        <div className="search-box-container">
          <input
            className="search-box"
            onChange={this.handleSearch}
            placeholder="Search"
            type="search"
            value={searchValue}
          />
          <button
            data-testid="searchButton"
            className="search-btn"
            type="button"
          >
            <IoSearchOutline className="search-icons" />
          </button>
        </div>
        <ul>
          {jobList.map(job => (
            <JobItems key={job.id} job={job} />
          ))}
        </ul>
      </div>
    ) : (
      <div className="no-jobs-container">
        <div className="search-box-container">
          <input
            id="inputSearch"
            className="search-box"
            onChange={this.handleSearch}
            placeholder="Search"
            type="search"
            value={searchValue}
          />
          <button
            type="button"
            className="search-btn"
            data-testid="searchButton"
          >
            <IoSearchOutline className="search-icons" />
          </button>
        </div>
        <img
          className="no-jobs-image"
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
        />
        <h1>No Jobs Found</h1>
        <p>We could not find any jobs. Try other filters.</p>
      </div>
    )
  }

  onFailure = () => (
    <div className="failure-view-container">
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button onClick={this.getJobs} type="button" className="button">
        Retry
      </button>
    </div>
  )

  onRender = () => {
    const {currentStatus} = this.state
    switch (currentStatus) {
      case apiStatus.loading:
        return this.onLoading()
      case apiStatus.success:
        return this.onSuccess()
      case apiStatus.failure:
        return this.onFailure()
      default:
        return null
    }
  }

  handleSalaryChange = e => {
    this.setState({minimumPackage: e.target.value}, this.getJobs)
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch('https://apis.ccbp.in/profile', options)
    const data = await response.json()
    const profileData = data.profile_details
    console.log(profileData)
    if (response.ok) {
      const profile = {
        name: profileData.name,
        profileImageUrl: profileData.profile_image_url,
        shortBio: profileData.short_bio,
      }
      this.setState({
        profileData: profile,
      })
    } else {
      this.setState({
        isErr: true,
      })
    }
  }

  getJobs = async () => {
    this.setState({
      currentStatus: apiStatus.loading,
    })
    const {minimumPackage, employeeType, searchValue} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    console.log(employeeType.length > 0 ? employeeType.join(',') : '')
    const response = await fetch(
      `https://apis.ccbp.in/jobs?employment_type=${
        employeeType.length > 0 ? employeeType.join(',') : ''
      }&minimum_package=${minimumPackage}&search=${searchValue}`,
      options,
    )
    if (response.ok) {
      const data = await response.json()
      const {jobs} = data
      console.log(jobs)
      const jobsList = jobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employeeType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
      }))
      this.setState({
        jobList: jobsList,
        currentStatus: apiStatus.success,
      })
    } else {
      this.setState({
        currentStatus: apiStatus.failure,
      })
    }
  }

  render() {
    const {isErr, profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData
    const {salaryRangesList, employmentTypesList} = this.props
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }
    return (
      <>
        <Header handleLogout={this.handleLogout} />
        <div className="main-container">
          <div className="query-container">
            {isErr ? (
              <div className="retry-container">
                <button
                  className="button"
                  onClick={this.getProfile}
                  type="button"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div className="profile-image-container">
                <img
                  alt="profile"
                  src={profileImageUrl}
                  className="profile-image"
                />
                <h1 className="profile-heading">{name}</h1>
                <p className="profile-para">{shortBio}</p>
              </div>
            )}
            <hr />
            <h1>Type of Employment</h1>
            <ul>
              {employmentTypesList.map(employee => (
                <li key={employee.employmentTypeId}>
                  <input
                    value={employee.employmentTypeId}
                    onChange={this.handleEmploymentTypeChange}
                    id={employee.employmentTypeId}
                    type="checkbox"
                  />
                  <label htmlFor={employee.employmentTypeId}>
                    {employee.label}
                  </label>
                </li>
              ))}
            </ul>
            <hr />
            <h1>Salary Range</h1>
            <ul>
              {salaryRangesList.map(salary => (
                <li key={salary.salaryRangeId}>
                  <input
                    value={salary.salaryRangeId}
                    onChange={this.handleSalaryChange}
                    name="salary"
                    type="radio"
                    id={salary.salaryRangeId}
                  />
                  <label htmlFor={salary.salaryRangeId}>{salary.label}</label>
                </li>
              ))}
            </ul>
          </div>
          <div>{this.onRender()}</div>
        </div>
      </>
    )
  }
}

export default Jobs
