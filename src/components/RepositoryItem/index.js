// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {each} = props
  const {name, id, issuesCount, forksCount, starsCount, avatarUrl} = each
  return (
    <li className="each-repo-container">
      <img src={avatarUrl} alt={name} className="avatar-img" />
      <h1>{name}</h1>
      <div className="stars-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="stars"
        />
        <p>{starsCount}</p>
      </div>

      <div className="forks-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="stars"
        />
        <p>{forksCount}</p>
      </div>

      <div className="issues-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="stars"
        />
        <p>{issuesCount}</p>
      </div>
    </li>
  )
}

export default RepositoryItem
