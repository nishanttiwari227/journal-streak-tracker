import { useEffect } from 'react'
import { connect } from 'react-redux'
import { getentries } from '../../actions/UserAction'
import TableComponent from '../../components/TableComponent'
import { Alert } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUserPlus,
  faUserPen,
  faUserMinus,
} from '@fortawesome/free-solid-svg-icons'

const Home = ({
  entries,
  action,
  filteredentries,
  filtered,
  showAlert,
  responseMessage,
  getentries,
}) => {
  useEffect(() => {
    setTimeout(() => {
      getentries()
    }, 300)
  }, [])

  return (
    
    <>
      <div className="container mt-4 mb-4">
        <h2>Journal Dashboard</h2>

        <div className="row">
          <div className="col-md-6">
            <div className="card p-3">
              <h5>Current Streak</h5>
              <h3>12 Days</h3>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3">
              <h5>Weekly Report</h5>
              <h3>5 Entries</h3>
            </div>
          </div>
        </div>
      </div>

      {showAlert && (
        <Alert
          variant={
            action === 'create'
              ? 'success'
              : action === 'delete'
              ? 'danger'
              : 'info'
          }
          className='text-center fw-bold'
        >
          <FontAwesomeIcon
            icon={
              action === 'create'
                ? faUserPlus
                : action === 'delete'
                ? faUserMinus
                : faUserPen
            }
          />{' '}
          {responseMessage}
        </Alert>
      )}
      <TableComponent
        entries={filteredentries.length !== 0 && filtered ? filteredentries : entries}
      />
    </>
  )
}

const mapStateProps = (state) => ({
  entries: state.User.entries,
  filteredentries: state.User.filteredentries,
  filtered: state.User.filtered,
  showAlert: state.User.showAlert,
  responseMessage: state.User.responseMessage,
  action: state.User.action,
})

export default connect(mapStateProps, { getentries })(Home)
