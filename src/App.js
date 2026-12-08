import "./App.css";

function App() {
  return (
    <div className = "App">
      <div className = "logo-box">
        <img src = "./tiwtter.webp" alt= "logo" className= "logo" />
        <h2>sign In to Twitter</h2>
        <button>
          <img src= "./apple.webp" alt= "logo"  />
          sign in with Apple
        </button>
        <button>
          <img src= "./google.webp" alt= "logo"  />
          sign in with Google
        </button>

        <hr></hr>
        <span>Or</span>

        <form>
          <input type= "text" placeholder = "Phone email or Username" />
          <button>Next</button>
        </form>

        <button>forget Password</button>
        <p>Dont't Have an Account? <a>Sign Up</a>
        </p>

        </div>
        </div>
    
  );
}

export default App;