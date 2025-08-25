import React, { useState } from 'react'
import Display from './components/Display'
import Form from './components/Form'
import './App.css'

const App = () => {
  const [dataFromChild, setDataFromChild] = useState(1);

  function handleDataFromChild(data) {
    setDataFromChild(data);
  }



  return (
    <div style={{ display: "flex", gap: "10%", width: "100vw" }}>
      <Display data={dataFromChild} />
      <Form sendDataToParent={handleDataFromChild} />
    </div>
  )
}

export default App
