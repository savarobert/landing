import './App.css'
import Header from './Components/Header'
import Body from './Components/Body'
import Footer from './Components/Footer'
import { Grid } from '@mui/material'
import NavBar from './Components/NavBar'

function App() {

  return (
    <>
      <Grid container sx={{ flexDirection: 'column' }}>
        <Grid className="NavBar" size={3}>
          <NavBar />
        </Grid>
        <Grid container spacing={2} direction="row" size={9} sx={{ justifyContent: 'center' }}>
          <Grid size={12}>
            <Header />
          </Grid>
          <Grid size={12}>
            <Body />
          </Grid>
          <Grid size={12}>
            <Footer />
          </Grid>
        </Grid>
      </Grid>
    </>
  )
}

export default App
