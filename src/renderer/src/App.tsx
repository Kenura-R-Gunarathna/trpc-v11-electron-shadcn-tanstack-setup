function App(): React.JSX.Element {
  const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')

  return (
    <>
      <h1>Product Management</h1>
      <form action="">
        <h2>Add Products</h2>
        <div>
          <label htmlFor="product-name">Product Name:</label>
          <input type="text" name="product-name" id="product-name" />
        </div>

        <div>
          <label htmlFor="product-description">Product Description:</label>
          <textarea
            name="product-description"
            id="product-description"
            cols={30}
            rows={10}
          ></textarea>
        </div>

        <div>
          <label htmlFor="product-price">Product Price:</label>
          <input type="number" name="product-price" id="product-price" />
        </div>

        <div>
          <label htmlFor="product-quantity">Product Quantity:</label>
          <input type="number" name="product-quantity" id="product-quantity" />
        </div>

        <div>
          <button type="submit" onClick={ipcHandle}>Add Product</button>
          <button type="reset">Reset</button>
        </div>
      </form>
    </>
  )
}

export default App
