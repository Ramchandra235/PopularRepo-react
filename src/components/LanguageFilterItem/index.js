// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {eachSubject, getClickedId, activeItem} = props
  const {id, language} = eachSubject
  const onClickLanguage = () => {
    getClickedId(id)
  }
  const activeClassStyle = activeItem ? 'active' : ''
  return (
    <li className="list-container" onClick={onClickLanguage}>
      <button className={`language-button ${activeClassStyle}`}>
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
