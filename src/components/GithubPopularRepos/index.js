import './index.css'
import {Component} from 'react'
import LanguageFilterItem from '../LanguageFilterItem'
import Loader from 'react-loader-spinner'
import RepositoryItem from '../RepositoryItem'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

// Write your code here

class GithubPopularRepos extends Component {
  state = {activeId: languageFiltersData[0].id, isLoading: false, repoList: []}

  componentDidMount() {
    this.getRepos()
  }

  getRepos = async () => {
    const {activeId, isLoading} = this.state
    this.setState({isLoading: true})

    const response = await fetch(
      `https://apis.ccbp.in/popular-repos?language=${activeId}`,
    )
    const data = await response.json()

    const updatedData = data.popular_repos.map(eachSubject => ({
      name: eachSubject.name,
      id: eachSubject.id,
      issuesCount: eachSubject.issues_count,
      forksCount: eachSubject.forks_count,
      starsCount: eachSubject.stars_count,
      avatarUrl: eachSubject.avatar_url,
    }))

    this.setState({repoList: updatedData, isLoading: false})
  }

  getClickedId = id => {
    this.setState({activeId: id}, this.getRepos)
  }

  renderLanguageFilter = () => {
    const {activeId} = this.state
    return (
      <ul className="languages-container">
        {languageFiltersData.map(eachSubject => (
          <LanguageFilterItem
            key={eachSubject.id}
            eachSubject={eachSubject}
            activeItem={activeId === eachSubject.id}
            getClickedId={this.getClickedId}
          />
        ))}
      </ul>
    )
  }

  renderRepoItem = () => {
    const {isLoading, repoList} = this.state
    return (
      <div>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
          </div>
        ) : repoList.length === 0 ? ( // check if no repos
          <div className="no-repo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
              alt="failure view"
              className="no-repo-image"
            />
            <p className="no-repo-text">No Popular Repositories Found</p>
          </div>
        ) : (
          <ul className="unordered-repo-container">
            {repoList.map(each => (
              <RepositoryItem key={each.id} each={each} />
            ))}
          </ul>
        )}
      </div>
    )
  }

  render() {
    return (
      <div className="github-bgcontainer">
        <h1 className="heading">Popular</h1>
        {this.renderLanguageFilter()}
        {this.renderRepoItem()}
      </div>
    )
  }
}

export default GithubPopularRepos
