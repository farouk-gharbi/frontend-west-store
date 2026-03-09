import { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import ProductCards from './ProductCards'
import { getAllProducts } from '../Redux/Actions/ProductActions'
import { Form, Container, Row, Col, Button, Spinner } from 'react-bootstrap'

const ProductList = () => {

  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()

  const { products = [], loading } = useSelector(
    state => state.ProductReducer
  )

  const [filters, setFilters] = useState({
    searchName: '',
    minPrice: '',
    maxPrice: '',
    category: searchParams.get('category') || ''
  })

  useEffect(() => {
    dispatch(getAllProducts())
  }, [dispatch])

  const filteredProducts = useMemo(() => {
    return products.filter(product => {

      const nameMatch = product.name
        ?.toLowerCase()
        .includes(filters.searchName.toLowerCase())

      const minMatch =
        filters.minPrice === '' ||
        product.prix >= Number(filters.minPrice)

      const maxMatch =
        filters.maxPrice === '' ||
        product.prix <= Number(filters.maxPrice)

      const categoryMatch =
        filters.category === '' ||
        product.category === filters.category

      return nameMatch && minMatch && maxMatch && categoryMatch
    })
  }, [products, filters])

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    })
  }

  const handleReset = () => {
    setFilters({
      searchName: '',
      minPrice: '',
      maxPrice: '',
      category: ''
    })
  }

  return (
    <Container className="my-5">

     <div className="filter-box">
  <h5 className="filter-title">Filters</h5>

  <Row className="filter-row align-items-end">

    <Col md={3} xs={12}>
      <Form.Group>
        <Form.Label>Search</Form.Label>
        <Form.Control
          type="text"
          name="searchName"
          placeholder="Product name..."
          value={filters.searchName}
          onChange={handleChange}
        />
      </Form.Group>
    </Col>

    <Col md={3} xs={6}>
      <Form.Group>
        <Form.Label>Category</Form.Label>
        <Form.Select
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="">All Categories</option>
          <option value="Laptop Gaming">Laptop Gaming</option>
          <option value="Desktop Gaming">Desktop Gaming</option>
          <option value="Accessories">Accessories</option>
        </Form.Select>
      </Form.Group>
    </Col>

    <Col md={2} xs={6}>
      <Form.Group>
        <Form.Label>Min</Form.Label>
        <Form.Control
          type="number"
          name="minPrice"
          placeholder="0"
          value={filters.minPrice}
          onChange={handleChange}
        />
      </Form.Group>
    </Col>

    <Col md={2} xs={6}>
      <Form.Group>
        <Form.Label>Max</Form.Label>
        <Form.Control
          type="number"
          name="maxPrice"
          placeholder="1000"
          value={filters.maxPrice}
          onChange={handleChange}
        />
      </Form.Group>
    </Col>

    <Col md={2} xs={12}>
      <Button
        variant="dark"
        className="filter-reset-btn"
        onClick={handleReset}
      >
        Reset
      </Button>
    </Col>

  </Row>
</div>

        <small className="text-muted mt-3 d-block">
          {filteredProducts.length} product(s) found
        </small>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
        </div>
      ) : filteredProducts.length > 0 ? (

        <Row>
          {filteredProducts.map(product => (
            <Col key={product._id} md={6} lg={4} xl={3} className="mb-4">
              <ProductCards product={product} />
            </Col>
          ))}
        </Row>

      ) : (
        <div className="text-center py-5">
          <h5 className="text-muted">
            No products match your filters
          </h5>
        </div>
      )}

    </Container>
  )
}

export default ProductList