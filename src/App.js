import logo from './logo.svg';
import './App.css';
import Header from './Header';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import Footer from './Footer';
import { blog } from './Data/blog';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faAdd, faPhone } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
function App() {

  let [count, setCount] = useState(0);
  let [pshow, setPshow] = useState(false);

  let increment = () => {
    setCount(count + 1);
  }
  let template = '';

  if(pshow){
    template = <>
            <button className="btn btn-danger" onClick={() => setPshow(false)}>Hide</button>
            <h2>Hello</h2>
          </>
  } else{
    template = <button className="btn btn-primary" onClick={() => setPshow(true)}>Show</button>
  }

  let displayData = () => {
    alert('Button Clicked');
  }

  let addData = (a,b) => {
    alert(a+b);
  }
 
  return (
    <div className="App">
      <div className='header'>
        <Header email = "Aftab@gmail.com" phone="1234567890">
          <FontAwesomeIcon icon={faPhone} className='text-danger' />
          <h1>Welcome to React App</h1>       
        </Header>
      </div>
      <img width = {200}  src="https://raw.githubusercontent.com/Aftab0023/covid-19-Analysis/refs/heads/main/screenshots/daily_cases_comparison.png" />
      <img width = {200}  src={logo} className='m-2'/>
      <FontAwesomeIcon icon={faFacebook}/>
      <div>
        {template}
      </div>        
      <div>
        <h2>Count: {count}</h2>
        <button className='btn btn-primary m-2' onClick={increment}><FontAwesomeIcon icon={faAdd} /></button>
      </div>
      <button className='btn btn-success m-2' onClick={() => addData(10,20)}>Add Data</button>
      <button className='btn btn-primary' onClick={displayData}>Click</button>
        {/* <Container fluid>
          <Container>
            <Row>
            <Col>
              Welcome to React Components
            </Col>
          </Row>
          <Row className='g-4'>
            <Col lg = "3" md ="6">   
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>A1</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              
              </Card>
            </Col>
            <Col lg = "3" md ="6">   
              <Card className="h-100">
                
                <Card.Body>
                  <Card.Title>A1</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg = "3" md ="6">   
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>A2</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg = "3" md ="6">   
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>A3</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
                
              </Card>
            </Col>
          </Row>
          </Container>
        </Container> */}
        <Container>
          <Row>

            {blog.map((v,i) => {
                return(
                  <Products pitem = {v} key = {i} /> 
                )
            })}

           
           
          </Row>
          
        </Container>
      <Footer />
      
    </div>
  );
}

// function Card() {
//   return (
//     <div className='cardItems'>
//       Card Div
//     </div>
//   );
// }
function Products({pitem}) {
  return (
    <div className='col-lg-3 col-md-6 mb-4'>
      <Card>
                <Card.Body>
                  <Card.Title>{pitem.title}</Card.Title>
                  <Card.Text>
                    {pitem.body}
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
                
              </Card>
    </div>
  );
} 

export default App;
