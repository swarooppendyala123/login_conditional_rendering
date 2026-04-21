import './index.css'

const Logout = (props) => {
  const {onLogout} = props
  return (
    <button type="button" className="button" onClick={onLogout}>
      Logout
    </button>
  )
}
export default Logout
