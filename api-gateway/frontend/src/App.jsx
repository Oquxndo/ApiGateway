import { Container, Navbar, Tab, Tabs } from 'react-bootstrap'
import UserList from './components/UserList'
import ProductList from './components/ProductsList'

function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>
            <div className="fs-3 fw-bolder text-warning">
            Microservicios App
            </div>
          </Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        <Tabs defaultActiveKey="usuarios" className="mb-3">
          <Tab eventKey="usuarios" title="Usuarios">
            <UserList />
          </Tab>
          <Tab eventKey="productos" title="Productos">
            <ProductList />
          </Tab>
        </Tabs>
      </Container>
    </>
  )
}

export default App
