import {Link} from 'react-router-dom'
import './index.css'

const JobItems = props => {
  const {job} = props
  const {
    id,
    companyLogoUrl,
    employeeType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = job
  return (
    <Link to={`/jobs/${id}`} className="jobs-link">
      <li className="job-details-container">
        <div className="job-main-container">
          <img
            alt="company logo"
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
          <h1>Description</h1>
          <p className="description-para">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobItems
