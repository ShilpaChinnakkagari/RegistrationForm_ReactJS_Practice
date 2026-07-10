

export function RegistrationForm(){

    function validate(e) {
        const name = document.getElementById("name");
        const pwd = document.getElementById("password");
        const age = document.getElementById("age");
        const mb = document.getElementById("mb");
        const rd1 = document.getElementById("rd1");
        const rd2 = document.getElementById("rd2");

        if(name.value.trim() === "" || name.value == null){
            alert("Enter your name, plz");
            return;
        }

        if(pwd.value.length < 7){
            alert("Password length must be greatr than 6");
            return;
        }

        if(age.value < 18){
            alert("Age must be greater than 18");
            return;
        }

        if(!(/^[6-9][0-9]{9}$/).test(mb.value)){
            alert("Mobile Number of length = 10 required");
            return;
        }

        if(!rd1.checked && !rd2.checked){
            alert("Provide your Gender");
            return;
        }

        alert("Form submitted");
    }

    return(
        <div id="bd" style={{backgroundColor : "darkblue", height : "100vh", width : "100vw", padding : "0px"}}>
            <div id="container" style = {{ 
                border : "2px solid blue",
                borderRadius : "5px",
                backgroundColor : "cyan",
                padding : "10px",
                margin : "5px", 
                boxShadow : "3px 5px 7px",
            }}>
            <form id="form" name="myForm" onSubmit = {validate}>
                <label htmlFor="name">Enter Your Name: </label>
                <input id="name" type = "text" placeholder = "Enter name"  style ={{borderRadius : "5px", padding : "3px", margin :"2px"}}/>

                <br></br>
                <br></br>

                <label htmlFor="pwd">Enter Your Password: </label>
                <input id="password" type = "password" placeholder = "Enter Password" style ={{borderRadius : "5px", padding : "3px", margin :"2px"}} />
                <br></br>
                <br></br>

                <label htmlFor="age">Enter Your Age: </label>
                <input id="age" type = "number" placeholder = "Enter Age" style ={{borderRadius : "5px", padding : "3px", margin :"2px"}} />
                <br></br>
                <br></br>

                <label htmlFor="Mobile Number">Enter Your Mobile Numer: </label>
                <input id="mb" type = "tel" placeholder = "Enter Phone Number" style ={{borderRadius : "5px", padding : "3px", margin :"2px"}} />
                <br></br>
                <br></br>

                <label for="gender">Choose Yr Gender: </label>
                <input type="radio" id="rd1" name="Rd" value="female"/>
                <label for="female"> Female </label>

                <input type="radio" id="rd2" name="Rd" value="male"/>
                <label for="male"> Male </label>


                <br></br>
                <br></br>
                <button style = {{color : "blue", fontWeight : "bold"}}>Submit</button>
            </form>
        </div>
        </div>
    );
}