function calculateItemAmount(price, quantity) {
    return price * quantity;
  }
  
  function calculateDiscount(subtotal) {
    let discount = 0;
  
    if (subtotal >= 5000) {
      discount = subtotal * 0.10;
    } else if (subtotal >= 3000) {
      discount = subtotal * 0.07;
    } else if (subtotal >= 1000) {
      discount = subtotal * 0.05;
    } else {
      discount = 0;
    }
  
    return discount;
  }
  
  function getDeliveryFee(option) {
    let fee = 0;
  
    switch (option) {
      case "1":
      case 1:
        fee = 0;
        break;
      case "2":
      case 2:
        fee = 80;
        break;
      case "3":
      case 3:
        fee = 150;
        break;
      default:
        fee = 0;
    }
  
    return fee;
  }
  
  const productsContainer = document.getElementById("productsContainer");
  const validationMessage = document.getElementById("validationMessage");
  const orderSummary = document.getElementById("orderSummary");

  document.getElementById("generateBtn").addEventListener("click", function () {
    const productCount = Number(document.getElementById("productCount").value);
  
    productsContainer.innerHTML = "";
  
    if (!productCount || productCount <= 0) {
      validationMessage.textContent = "Please enter a valid number of products.";
      return;
    }
  
    validationMessage.textContent = "";
  
    for (let i = 0; i < productCount; i++) {
      const div = document.createElement("div");
      div.innerHTML = `
        <p>Product ${i + 1}</p>
        <label for="productName-${i}">Product Name</label>
        <input type="text" id="productName-${i}">
  
        <label for="productPrice-${i}">Price</label>
        <input type="number" id="productPrice-${i}">
  
        <label for="productQuantity-${i}">Quantity</label>
        <input type="number" id="productQuantity-${i}">
        <hr>
      `;
      productsContainer.appendChild(div);
    }
  });
 
  document.getElementById("calculateBtn").addEventListener("click", function () {
    validationMessage.textContent = "";
    orderSummary.textContent = "";
  
    const customerName = document.getElementById("customerName").value.trim();
    const productCount = Number(document.getElementById("productCount").value);
 
    if (customerName === "") {
      validationMessage.textContent = "Customer name is required.";
      return;
    }
 
    if (!productCount || productCount <= 0) {
      validationMessage.textContent = "Number of products must be a valid positive number.";
      return;
    }
  
    let subtotal = 0;
    let productDetails = "";
 
    for (let i = 0; i < productCount; i++) {
      const nameField = document.getElementById(`productName-${i}`);
      const priceField = document.getElementById(`productPrice-${i}`);
      const quantityField = document.getElementById(`productQuantity-${i}`);
  
      if (!nameField || !priceField || !quantityField) {
        validationMessage.textContent = "Please generate the product fields first.";
        return;
      }
  
      const name = nameField.value.trim();
      const price = parseFloat(priceField.value);
      const quantity = parseFloat(quantityField.value);
  
      if (name === "") {
        validationMessage.textContent = `Product ${i + 1}: name is required.`;
        return;
      }
  
      if (isNaN(price) || price <= 0) {
        validationMessage.textContent = `Product ${i + 1}: price must be a valid positive number.`;
        return;
      }
  
      if (isNaN(quantity) || quantity <= 0) {
        validationMessage.textContent = `Product ${i + 1}: quantity must be a valid positive number.`;
        return;
      }
  
      const amount = calculateItemAmount(price, quantity);
      subtotal += amount;
  
      productDetails += `
  ${i + 1}. ${name}
     Price: \u20b1${price.toFixed(2)}
     Quantity: ${quantity}
     Amount: \u20b1${amount.toFixed(2)}
  `;
    }

    const discountAmount = calculateDiscount(subtotal);
    let discountRate = 0;
    if (subtotal >= 5000) discountRate = 10;
    else if (subtotal >= 3000) discountRate = 7;
    else if (subtotal >= 1000) discountRate = 5;
    else discountRate = 0;

    const deliveryOption = document.getElementById("deliveryOption").value;
    const deliveryFee = getDeliveryFee(deliveryOption);
  
    let deliveryType = "";
    switch (deliveryOption) {
      case "1":
        deliveryType = "Store Pickup";
        break;
      case "2":
        deliveryType = "Standard Delivery";
        break;
      case "3":
        deliveryType = "Express Delivery";
        break;
    }
  
    const finalAmount = subtotal - discountAmount + deliveryFee;
  
    orderSummary.textContent =
  `MINI STORE CHECKOUT SYSTEM
  
  Customer: ${customerName}
  ${productDetails}
  ORDER SUMMARY
  Subtotal: \u20b1${subtotal.toFixed(2)}
  Discount Rate: ${discountRate}%
  Discount Amount: \u20b1${discountAmount.toFixed(2)}
  Delivery Type: ${deliveryType}
  Delivery Fee: \u20b1${deliveryFee.toFixed(2)}
  Final Amount: \u20b1${finalAmount.toFixed(2)}`;
  });