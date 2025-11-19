# JSON to TOON Converter - Backend

A FastAPI-based backend service for converting JSON to TOON (Token-Oriented Object Notation) and vice versa.

## TOON Format Specification

TOON (Token-Oriented Object Notation) is a compact, intelligent representation of data with special handling for tabular data:

### Basic Types
- **Objects**: `{key1:value1,key2:value2}`
- **Regular Arrays**: `[value1,value2,...]`
- **Strings**: `"text"`
- **Numbers**: `123`, `45.67`
- **Booleans**: `true`, `false`
- **Null**: `null`

### Tabular Format (Special for Arrays of Objects)

When an array contains **only objects with the same keys**, TOON uses a compact tabular notation:

```
keyName[count]{field1,field2,...}:
  value1,value2,...
  value1,value2,...
```

This is much more space-efficient than traditional JSON for tabular data!

### Examples

**Example 1: Simple Object**

JSON:
```json
{
  "name": "John",
  "age": 30,
  "active": true
}
```

TOON:
```
{name:"John",age:30,active:true}
```

**Example 2: Array of Uniform Objects (Tabular Format)**

JSON:
```json
{
  "users": [
    { "id": 1, "name": "Alice", "role": "admin" },
    { "id": 2, "name": "Bob", "role": "user" }
  ]
}
```

TOON:
```
{users[2]{id,name,role}:
  1,"Alice","admin"
  2,"Bob","user"}
```

**Example 3: Mixed Data (Objects + Tables)**

JSON:
```json
{
  "company": "TechCorp",
  "employees": [
    { "id": 1, "name": "Alice", "dept": "Engineering" },
    { "id": 2, "name": "Bob", "dept": "Sales" }
  ]
}
```

TOON:
```
{company:"TechCorp",employees[2]{id,name,dept}:
  1,"Alice","Engineering"
  2,"Bob","Sales"}
```

### Benefits of TOON Format

- **Compact**: Tabular data is significantly more compact than JSON
- **Readable**: Still human-readable while being more space-efficient
- **Bidirectional**: Full conversion support between JSON and TOON
- **Intelligent**: Automatically detects and uses tabular format for object arrays

## Prerequisites

- Python 3.8+
- pip

## Installation

```bash
pip install -r requirements.txt
```

## Running the Server

```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Swagger UI

Visit `http://localhost:8000/docs` to access the interactive Swagger UI where you can test the endpoints.

### ReDoc

Visit `http://localhost:8000/redoc` for alternative API documentation.

## API Endpoints

### 1. Health Check
- **Endpoint**: `GET /`
- **Description**: Check if the API is running

### 2. Generic Conversion
- **Endpoint**: `POST /api/convert`
- **Description**: Convert between JSON and TOON
- **Request Body**:
  ```json
  {
    "json_input": "{\"name\": \"John\", \"age\": 30}"
  }
  ```
  or
  ```json
  {
    "toon_input": "{name:\"John\",age:30}"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "toon_output": "{name:\"John\",age:30}"
  }
  ```

### 3. JSON to TOON
- **Endpoint**: `POST /api/json-to-toon`
- **Description**: Convert JSON to TOON format
- **Request Body**:
  ```json
  {
    "json_input": "{\"name\": \"John\"}"
  }
  ```

### 4. TOON to JSON
- **Endpoint**: `POST /api/toon-to-json`
- **Description**: Convert TOON to JSON format
- **Request Body**:
  ```json
  {
    "toon_input": "{name:\"John\"}"
  }
  ```

## Technologies Used

- FastAPI
- Uvicorn
- Pydantic
- Python 3.8+
