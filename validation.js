 // input validation function
        function validateForm() {
            // first name input value
            const first = document.getElementById('firstName').value;
            // last name input value
            const last = document.getElementById('lastName').value;
            // zip input value
            const zip = document.getElementById('zipCode').value;
            // display feedback
            const status = document.getElementById('statusMessage');
            
            // combining first name and last name with a space
            const fullName = first + " " + last;

            // verify length of name fields
            if (fullName.length > 20) {
                // warning via innerHTML
                status.innerHTML = " Name must be 20 characters or less.";
                // color change
                status.style.color = "#ff4d4d";
                // program stop
                return false;
            }

            // zip code exactly 5 characters
            const zipRegex = /^[0-9]{5}$/;
            // test to ensure zip is correct
            if (!zipRegex.test(zip)) {
                // warning via innerHTML
                status.innerHTML = " Zip Code must be exactly 5 digits.";
                // color change
                status.style.color = "#ff4d4d";
                // program stop
                return false;
            }

            // secret message
            status.innerHTML = "You are validated.  Be sure to drink your Ovaltine!";
            // change color
            status.style.color = "#00ff88";
            // program stop
            return false;
        }