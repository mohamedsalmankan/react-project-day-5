import './index.css'

const EventItem = props => {
  const {productDetails, actionTheEl} = props
  const {id, imageUrl, name, location, registrationStatus} = productDetails
  const onClickBtn = () => {
    actionTheEl(id)
  }
  return (
    <li className="card">
      <button type="button" className="btn">
        <img className="img" src={imageUrl} alt="event" onClick={onClickBtn} />
      </button>
      <p className="card-heading">{name}</p>
      <p className="card-discription">{location}</p>
    </li>
  )
}

export default EventItem
