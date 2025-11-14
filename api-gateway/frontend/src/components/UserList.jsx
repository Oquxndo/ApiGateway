import { useState, useEffect } from 'react'
import { Table, Button, Spinner, Alert} from 'react-bootstrap'
import axios from 'axios'

function UserList() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            setLoading(true)
            const response = await axios.get('http://localhost:3000/usuarios')
            setUsers(response.data)
            setError(null)
        } catch (err) {
            setError('Error al cargar usuarios. Verifica que el API Gateway esté corriendo.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const createUser = async () => {
        const nombre = prompt('Ingrese el nombre del usuario:')
        const email = prompt('Ingrese el email del usuario:')
        const telefono = prompt('Ingrese el teléfono del usuario:') 
        if (nombre && email && telefono) {
            try {
                await axios.post('http://localhost:3000/usuarios/', { nombre, email, telefono })
                alert('Usuario creado exitosamente')
                fetchUsers()
            } catch (err) {
                alert('Error al crear usuario')
                console.error(err)
            }
        }
    }

    const deleteUser = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
            try {
                await axios.delete(`http://localhost:3000/usuarios/${id}`)
                alert('Usuario eliminado exitosamente')
                fetchUsers()
            } catch (err) {
                alert('Error al eliminar usuario')
                console.error(err)
            }
        }
    }

    if (loading) {
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" role="status" variant="primary">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
                <p className="mt-2">Cargando usuarios...</p>
            </div>
        )
    }

    if (error) {
        return <Alert variant="danger">{error}</Alert>
    }

    if (users.length === 0) {
        return <Alert variant="info">No hay usuarios registrados</Alert>
    }

    return (
        <div>
            <div className="d-flex align-items-center justify-content-between ">

                <div className="d-flex gap-3 align-items-center">

                        <h2>Lista de Usuarios</h2>

                        <Button className='btn btn-secondary' onClick={fetchUsers}>Refrescar Lista</Button>

                        <Button className="btn btn-primary" onClick={createUser}>Agregar Usuario</Button>
                </div>
                <div className="d-flex align-items-center">
                    <Button variant="success">{users.length} usuario(s)</Button>
                </div>
            </div>

            <Table striped bordered hover responsive>
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.nombre}</td>
                            <td>{user.email}</td>
                            <td>{user.telefono}</td>
                            <td>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => deleteUser(user.id)}
                                >
                                    🗑️ Eliminar
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}

export default UserList