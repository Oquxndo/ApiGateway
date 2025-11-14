import { useState, useEffect } from 'react'
import { Table, Button, Spinner, Alert, Badge } from 'react-bootstrap'
import axios from 'axios'

const ApiProduct = axios.create({
    baseURL: 'http://localhost:3000/productos',
    headers: {
        'Content-Type': 'application/json'
    }
})

function ProductList() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            setLoading(true)
            const response = await ApiProduct.get('/')
            console.log('Productos recibidos:', response.data) // Debug
            setProducts(response.data)
            setError(null)
        } catch (err) {
            setError('Error al cargar productos. Verifica que el API Gateway esté corriendo.')
            console.error('Error al cargar productos:', err)
        } finally {
            setLoading(false)
        }
    }

    const createProduct = async () => {
        const nombre = prompt('Ingrese el nombre del producto:')
        if (!nombre) return
        
        const precio = prompt('Ingrese el precio del producto:')
        if (!precio) return
        
        const clienteID = prompt('Ingrese el ID del cliente (usuario):')
        if (!clienteID) return

        try {
            const productData = {
                nombre: nombre.trim(),
                precio: Number(precio),
                clienteID: clienteID.trim()
            }
            
            console.log('Enviando producto:', productData) // Debug
            
            const response = await ApiProduct.post('/', productData)
            
            console.log('Producto creado:', response.data) // Debug
            alert('Producto creado exitosamente')
            fetchProducts()
        } catch (err) {
            console.error('Error completo:', err.response?.data || err) // Debug
            const errorMsg = err.response?.data?.message || 'Error al crear producto'
            alert(errorMsg)
        }
    }

    const deleteProduct = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await ApiProduct.delete(`/${id}`)
                alert('Producto eliminado exitosamente')
                fetchProducts()
            } catch (err) {
                console.error('Error al eliminar:', err)
                alert('Error al eliminar producto')
            }
        }
    }

    if (loading) {
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" role="status" variant="success">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
                <p className="mt-2">Cargando productos...</p>
            </div>
        )
    }

    if (error) {
        return <Alert variant="danger">{error}</Alert>
    }

    if (products.length === 0) {
        return (
            <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2>Lista de Productos</h2>
                    <Button variant="primary" onClick={createProduct}>
                        ➕ Crear Producto
                    </Button>
                </div>
                <Alert variant="info">
                    No hay productos registrados. Haz clic en "Crear Producto" para agregar uno.
                </Alert>
            </div>
        )
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex gap-3 align-items-center">
                    <h2>Lista de Productos</h2>
                    <Button variant="primary" onClick={createProduct}>
                        ➕ Crear Producto
                    </Button>
                </div>
                <Badge bg="success" className="fs-6">
                    {products.length} producto(s)
                </Badge>
            </div>

            <Table striped bordered hover responsive>
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Cliente ID</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id}>
                            <td><code>{product._id}</code></td>
                            <td>{product.nombre}</td>
                            <td>
                                <Badge bg="success">${product.precio}</Badge>
                            </td>
                            <td>
                                <Badge bg="info">{product.clienteID || 'N/A'}</Badge>
                            </td>
                            <td>
                                <Button 
                                    variant="danger" 
                                    size="sm" 
                                    onClick={() => deleteProduct(product._id)}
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

export default ProductList