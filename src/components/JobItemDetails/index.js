import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'LOADING',
  failure: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    apiStatusState: apiStatus.initial,
  }

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    this.setState({
      apiStatusState: apiStatus.loading,
    })
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    let data = await response.json()
    const similarJobs = data.similar_jobs
    data = data.job_details
    if (response.ok) {
      data = {
        companyLogoUrl: data.company_logo_url,
        companyWebsiteUrl: data.company_website_url,
        employeeType: data.employment_type,
        id: data.id,
        jobDescription: data.job_description,
        lifeAtCompany: data.life_at_company,
        location: data.location,
        packagePerAnnum: data.package_per_annum,
        rating: data.rating,
        skills: data.skills,
        title: data.title,
        similarJobs,
      }
      this.setState({
        apiStatusState: apiStatus.success,
        jobDetails: data,
      })
    } else {
      this.setState({
        apiStatusState: apiStatus.failure,
      })
    }
  }

  onSuccess = () => {
    const {jobDetails} = this.state
    const {
      employeeType,
      lifeAtCompany,
      location,
      jobDescription,
      title,
      skills,
      companyLogoUrl,
      companyWebsiteUrl,
      packagePerAnnum,
      rating,
      similarJobs,
    } = jobDetails
    return (
      <div className="main-job-details-container">
        <Header />
        <div className="job-item-details-container">
          <div className="job-main-container">
            <img
              alt="job details company logo"
              className="company-logo-image"
              src={companyLogoUrl}
            />
            <div className="job-details-header-container">
              <h1>{title}</h1>
              <p>{rating}</p>
            </div>
          </div>
          <div className="job-body-container">
            <div className="location-container">
              <p>{location}</p>
              <p>{employeeType}</p>
            </div>
            <p>{packagePerAnnum}</p>
          </div>
          <hr className="hr-line" />
          <div className="description-container">
            <div className="company-website-container">
              <h1>Description</h1>
              <a className="company-website" href={companyWebsiteUrl}>
                Visit
              </a>
            </div>
            <p className="description-item-para">{jobDescription}</p>
          </div>
          <h1 className="heading">Skills</h1>
          <ul className="skills-ul-container">
            {skills &&
              skills.length > 0 &&
              skills.map(skill => (
                <li key={skill.name} className="skill-list-container">
                  <img alt={skill.name} src={skill.image_url} />
                  <p className="skill-para">{skill.name}</p>
                </li>
              ))}
          </ul>
          <h1 className="heading">Life at Company</h1>
          {lifeAtCompany && (
            <div className="life-at-company-container">
              <p>{lifeAtCompany.description}</p>
              <img alt="life at company" src={lifeAtCompany.image_url} />
            </div>
          )}
        </div>

        <h1 className="heading">Similar Jobs</h1>
        <ul className="similar-jobs-container">
          {similarJobs &&
            similarJobs.length > 0 &&
            similarJobs.map(job => (
              <li key={job.id} className="similar-job-list-container">
                <div className="job-main-container">
                  <img
                    alt="similar job company logo"
                    className="company-logo-image"
                    src={job.company_logo_url}
                  />
                  <div className="job-details-header-container">
                    <h1>{job.title}</h1>
                    <p>{job.rating}</p>
                  </div>
                </div>
                <div className="job-body-container">
                  <div className="location-container">
                    <p>{job.location}</p>
                    <p>{job.employment_type}</p>
                  </div>
                </div>
                <hr className="hr-line" />
                <div className="description-container">
                  <h1>Description</h1>
                  <p className="description-para">{job.job_description}</p>
                </div>
              </li>
            ))}
        </ul>
      </div>
    )
  }

  onFailure = () => (
    <div className="failure-view-item-container">
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-para">
        We cannot seem to find the page you are looking for
      </p>
      <button onClick={this.getDetails} type="button" className="button">
        Retry
      </button>
    </div>
  )

  onLoading = () => (
    <div data-testid="loader" className="loading-container">
      <Loader />
    </div>
  )

  onRender = () => {
    const {apiStatusState} = this.state
    switch (apiStatusState) {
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

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }
    return this.onRender()
  }
}

export default JobItemDetails
