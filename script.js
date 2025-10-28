// Get DOM elements
const apiEndpointInput = document.getElementById('apiEndpoint');
const itemIdInput = document.getElementById('itemId');
const addItemBtn = document.getElementById('addItemBtn');
const viewCartBtn = document.getElementById('viewCartBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const apiResponseArea = document.getElementById('apiResponse');

// Helper function to display response in the text area
function displayResponse(message) {
  const timestamp = new Date().toLocaleTimeString();
  apiResponseArea.value = `[${timestamp}]\n${message}\n\n` + apiResponseArea.value;
}

// Helper function to format JSON
function formatJSON(obj) {
  return JSON.stringify(obj, null, 2);
}

// Add Item (POST)
addItemBtn.addEventListener('click', async () => {
  const apiUrl = apiEndpointInput.value.trim();
  const itemId = itemIdInput.value.trim();

  if (!apiUrl) {
    displayResponse('❌ ERROR: Please enter an API Endpoint URL');
    return;
  }

  if (!itemId) {
    displayResponse('❌ ERROR: Please enter an Item ID');
    return;
  }

  try {
    displayResponse(`🔄 POST Request to: ${apiUrl}\nPayload: {"item_id": "${itemId}", "quantity": 1}`);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        item_id: itemId,
        quantity: 1
      })
    });

    const data = await response.json();

    if (response.ok) {
      displayResponse(`✅ SUCCESS (${response.status})\n${formatJSON(data)}`);
      itemIdInput.value = ''; // Clear input on success
    } else {
      displayResponse(`❌ ERROR (${response.status})\n${formatJSON(data)}`);
    }

  } catch (error) {
    displayResponse(`❌ NETWORK ERROR\n${error.message}\n\nDetails: ${error.stack || 'No additional details'}`);
  }
});

// View Cart (GET)
viewCartBtn.addEventListener('click', async () => {
  const apiUrl = apiEndpointInput.value.trim();

  if (!apiUrl) {
    displayResponse('❌ ERROR: Please enter an API Endpoint URL');
    return;
  }

  try {
    displayResponse(`🔄 GET Request to: ${apiUrl}`);

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (response.ok) {
      displayResponse(`✅ SUCCESS (${response.status})\n${formatJSON(data)}`);
    } else {
      displayResponse(`❌ ERROR (${response.status})\n${formatJSON(data)}`);
    }

  } catch (error) {
    displayResponse(`❌ NETWORK ERROR\n${error.message}\n\nDetails: ${error.stack || 'No additional details'}`);
  }
});

// Clear Cart (DELETE)
clearCartBtn.addEventListener('click', async () => {
  const apiUrl = apiEndpointInput.value.trim();

  if (!apiUrl) {
    displayResponse('❌ ERROR: Please enter an API Endpoint URL');
    return;
  }

  try {
    displayResponse(`🔄 DELETE Request to: ${apiUrl}`);

    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();

    if (response.ok) {
      displayResponse(`✅ SUCCESS (${response.status})\n${formatJSON(data)}`);
    } else {
      displayResponse(`❌ ERROR (${response.status})\n${formatJSON(data)}`);
    }

  } catch (error) {
    displayResponse(`❌ NETWORK ERROR\n${error.message}\n\nDetails: ${error.stack || 'No additional details'}`);
  }
});
