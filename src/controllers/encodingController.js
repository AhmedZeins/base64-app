/**
 * Controller for handling Base64 encoding and decoding operations
 */

// Function to encode a string to Base64
const encodeToBase64 = (req, res) => {
  try {
    console.log('Encode request received:', req.body);
    const { text } = req.body;
    
    if (!text) {
      console.log('Text is required but was not provided');
      return res.status(400).json({ error: 'Text is required' });
    }
    
    // Convert the string to Base64
    const encodedText = Buffer.from(text).toString('base64');
    console.log('Encoded text:', encodedText);
    
    const response = { result: encodedText };
    console.log('Sending response:', response);
    
    // Set explicit headers to ensure proper response
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    
    // Send the response with end() to ensure it completes
    res.status(200).send(JSON.stringify(response));
    console.log('Response sent successfully');
    return;
  } catch (error) {
    console.error('Error encoding text:', error);
    return res.status(500).json({ error: 'Failed to encode text' });
  }
};

// Function to decode a Base64 string
const decodeFromBase64 = (req, res) => {
  try {
    console.log('Decode request received:', req.body);
    const { text } = req.body;
    
    if (!text) {
      console.log('Text is required but was not provided');
      return res.status(400).json({ error: 'Text is required' });
    }
    
    // Convert the Base64 string back to plain text
    const decodedText = Buffer.from(text, 'base64').toString('utf-8');
    console.log('Decoded text:', decodedText);
    
    const response = { result: decodedText };
    console.log('Sending response:', response);
    
    // Set explicit headers to ensure proper response
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    
    // Send the response with end() to ensure it completes
    res.status(200).send(JSON.stringify(response));
    console.log('Response sent successfully');
    return;
  } catch (error) {
    console.error('Error decoding text:', error);
    return res.status(500).json({ error: 'Failed to decode text. Make sure the input is a valid Base64 string.' });
  }
};

module.exports = {
  encodeToBase64,
  decodeFromBase64
};