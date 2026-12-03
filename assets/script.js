/* =========================================================
  Nootech Computer Centre Enquiry Form
   DIRECT SUBMISSION CONTROLLER
   ========================================================= */

/*
 * IMPORTANT:
 * This version intentionally does NOT use:
 * - fetch()
 * - CORS
 * - JSONP
 * - hidden iframes
 * - postMessage()
 * - polling
 * - timeout-based success detection
 *
 * The browser submits the form directly to the Apps Script
 * Web App as a normal HTML POST.
 *
 * Apps Script saves the enquiry and returns the Thank You
 * page containing the REAL Enquiry ID.
 */


/* =========================================================
   GOOGLE APPS SCRIPT URL
   ========================================================= */

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycby-Zk32-SUcV_DKrIIN_RznmKJDInx-ZSLwQJe4Os4_F1JpxwEwlGGc6PPZ0bmpZ4O6rg/exec";


/* =========================================================
   APPLICATION INITIALIZATION
   ========================================================= */

function initializeEnquiryForm() {

    /* =====================================================
       DOM ELEMENTS
       ===================================================== */

    const enquiryForm =
        document.getElementById("enquiryForm");

    const submitButton =
        document.getElementById("submitButton");

    const buttonText =
        document.getElementById("buttonText");

    const loadingSpinner =
        document.getElementById("loadingSpinner");

    const enquiryMessage =
        document.getElementById("enquiryMessage");

    const characterCounter =
        document.getElementById("characterCounter");

    const mobileInput =
        document.getElementById("mobile");

    const alternateMobileInput =
        document.getElementById("alternateMobile");

    const aadhaarInput =
        document.getElementById("aadhaarNo");

    const passportPhotoInput =
        document.getElementById("passportPhoto");

    const signatureInput =
        document.getElementById("signatureFile");


    /* =====================================================
       FORM CHECK
       ===================================================== */

    if (!enquiryForm) {

        console.error(
            "NTC Enquiry Form not found."
        );

        return;
    }


    /* =====================================================
       LOADING STATE
       ===================================================== */

    function setLoading(loading) {

        if (submitButton) {

            submitButton.disabled =
                loading;
        }


        if (loading) {

            if (submitButton) {

                submitButton.classList.add(
                    "loading"
                );
            }


            if (buttonText) {

                buttonText.textContent =
                    "SUBMITTING...";
            }


            if (loadingSpinner) {

                loadingSpinner.style.display =
                    "inline-block";
            }

        }

        else {

            if (submitButton) {

                submitButton.classList.remove(
                    "loading"
                );
            }


            if (buttonText) {

                buttonText.textContent =
                    "SEND ENQUIRY";
            }


            if (loadingSpinner) {

                loadingSpinner.style.display =
                    "";
            }
        }
    }


    /* =====================================================
       SHOW FIELD ERROR
       ===================================================== */

    function showError(
        fieldId,
        message
    ) {

        const field =
            document.getElementById(
                fieldId
            );


        const error =
            document.getElementById(
                fieldId + "Error"
            );


        if (field) {

            field.classList.add(
                "input-error"
            );
        }


        if (error) {

            error.textContent =
                message;
        }
    }


    /* =====================================================
       CLEAR ALL ERRORS
       ===================================================== */

    function clearErrors() {

        document
            .querySelectorAll(
                ".input-error"
            )
            .forEach(
                function (element) {

                    element.classList.remove(
                        "input-error"
                    );

                }
            );


        document
            .querySelectorAll(
                ".error-message"
            )
            .forEach(
                function (element) {

                    element.textContent =
                        "";

                }
            );
    }


    /* =====================================================
       FORM VALIDATION
       ===================================================== */

    function validateForm() {

        let valid = true;


        clearErrors();


        /* -------------------------------------------------
           STUDENT NAME
           ------------------------------------------------- */

        const studentName =
            document.getElementById(
                "studentName"
            );


        if (
            !studentName ||
            !studentName.value.trim()
        ) {

            showError(
                "studentName",
                "Please enter student name."
            );


            valid = false;
        }


        /* -------------------------------------------------
           GUARDIAN NAME
           ------------------------------------------------- */

        const guardianName =
            document.getElementById(
                "guardianName"
            );


        if (
            !guardianName ||
            !guardianName.value.trim()
        ) {

            showError(
                "guardianName",
                "Please enter guardian name."
            );


            valid = false;
        }


        /* -------------------------------------------------
           GUARDIAN TYPE
           ------------------------------------------------- */

        const guardianType =
            document.getElementById(
                "guardianType"
            );


        if (
            !guardianType ||
            !guardianType.value
        ) {

            showError(
                "guardianType",
                "Please select guardian type."
            );


            valid = false;
        }


        /* -------------------------------------------------
           MOBILE
           ------------------------------------------------- */

        const mobile =
            document.getElementById(
                "mobile"
            );


        if (
            !mobile ||
            !/^[6-9]\d{9}$/.test(
                mobile.value.trim()
            )
        ) {

            showError(
                "mobile",
                "Enter a valid 10-digit mobile number."
            );


            valid = false;
        }


        /* -------------------------------------------------
           AADHAAR NUMBER (OPTIONAL)
           ------------------------------------------------- */

        const aadhaarNo =
            document.getElementById("aadhaarNo");

        if (
            aadhaarNo &&
            aadhaarNo.value.trim() &&
            !/^\d{12}$/.test(aadhaarNo.value.trim())
        ) {

            showError(
                "aadhaarNo",
                "Enter a valid 12-digit Aadhaar number."
            );

            valid = false;
        }


        /* -------------------------------------------------
           ALTERNATE MOBILE NUMBER (OPTIONAL)
           ------------------------------------------------- */

        const alternateMobile =
            document.getElementById("alternateMobile");

        if (
            alternateMobile &&
            alternateMobile.value.trim() &&
            !/^[6-9]\d{9}$/.test(alternateMobile.value.trim())
        ) {

            showError(
                "alternateMobile",
                "Enter a valid 10-digit alternate mobile number."
            );

            valid = false;
        }


        /* -------------------------------------------------
           EMAIL
           ------------------------------------------------- */

        const email =
            document.getElementById(
                "email"
            );


        if (
            email &&
            email.value.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                email.value.trim()
            )
        ) {

            showError(
                "email",
                "Please enter a valid email address."
            );


            valid = false;
        }


        /* -------------------------------------------------
           COURSE
           ------------------------------------------------- */

        const courseEnquiryFor =
            document.getElementById(
                "courseEnquiryFor"
            );


        if (
            !courseEnquiryFor ||
            !courseEnquiryFor.value
        ) {

            showError(
                "courseEnquiryFor",
                "Please select the course."
            );


            valid = false;
        }


        /* -------------------------------------------------
           BATCH TYPE
           ------------------------------------------------- */

        const batchType =
            document.querySelector(
                'input[name="batchType"]:checked'
            );


        if (!batchType) {

            const error =
                document.getElementById(
                    "batchTypeError"
                );


            if (error) {

                error.textContent =
                    "Please select a Batch type.";
            }


            valid = false;
        }


        /* -------------------------------------------------
           LANGUAGE PREFERENCE
           ------------------------------------------------- */

        const languagePreference =
            document.getElementById("languagePreference");

        if (!languagePreference || !languagePreference.value) {

            showError(
                "languagePreference",
                "Please select your language preference."
            );

            valid = false;
        }


        /* -------------------------------------------------
           HOW DID YOU HEAR ABOUT US?
           ------------------------------------------------- */

        const heardAboutUs =
            document.getElementById("heardAboutUs");

        if (!heardAboutUs || !heardAboutUs.value) {

            showError(
                "heardAboutUs",
                "Please select how you heard about us."
            );

            valid = false;
        }


        return valid;
    }


    /* =====================================================
       ADD / UPDATE HIDDEN FIELD
       ===================================================== */

    function addHiddenField(
        name,
        value
    ) {

        let input =
            enquiryForm.querySelector(
                'input[type="hidden"][name="' +
                name +
                '"]'
            );


        if (!input) {

            input =
                document.createElement(
                    "input"
                );


            input.type =
                "hidden";


            input.name =
                name;


            enquiryForm.appendChild(
                input
            );
        }


        input.value =
            value === null ||
            value === undefined
                ? ""
                : String(value);
    }


    /* =====================================================
       CHARACTER COUNTER
       ===================================================== */

    if (
        enquiryMessage &&
        characterCounter
    ) {

        characterCounter.textContent =
            enquiryMessage.value.length +
            " / 1000";


        enquiryMessage.addEventListener(
            "input",
            function () {

                characterCounter.textContent =
                    this.value.length +
                    " / 1000";

            }
        );
    }


    /* =====================================================
       MOBILE NUMBER INPUT
       ===================================================== */

    if (mobileInput) {

        mobileInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(
                            /\D/g,
                            ""
                        )
                        .slice(
                            0,
                            10
                        );

            }
        );
    }


    /* =====================================================
       FILE UPLOAD HELPERS
       Files are converted to Base64 hidden fields so the
       existing direct Apps Script POST flow can be retained.
       Apps Script must decode and save these fields.
       ===================================================== */

    const MAX_FILE_SIZE = 1024 * 1024;

    function validateSelectedFile(input, errorId, labelId) {

        const error = document.getElementById(errorId);
        const label = document.getElementById(labelId);

        if (error) {
            error.textContent = "";
        }

        if (!input || !input.files || !input.files[0]) {
            return true;
        }

        const file = input.files[0];
        const allowedTypes = ["image/jpeg", "image/png"];

        if (!allowedTypes.includes(file.type)) {
            if (error) {
                error.textContent = "Only JPG, JPEG or PNG files are allowed.";
            }
            return false;
        }

        if (file.size > MAX_FILE_SIZE) {
            if (error) {
                error.textContent = "File size must not exceed 1 MB.";
            }
            return false;
        }

        if (label) {
            label.textContent = file.name;
        }

        return true;
    }


    function fileToBase64(file) {

        return new Promise(function (resolve, reject) {

            const reader = new FileReader();

            reader.onload = function () {
                const result = String(reader.result || "");
                resolve(result.includes(",") ? result.split(",")[1] : result);
            };

            reader.onerror = function () {
                reject(new Error("Unable to read selected file."));
            };

            reader.readAsDataURL(file);

        });
    }


    function setHiddenFieldValue(name, value) {

        let input = enquiryForm.querySelector(
            'input[type="hidden"][name="' + name + '"]'
        );

        if (!input) {
            input = document.createElement("input");
            input.type = "hidden";
            input.name = name;
            enquiryForm.appendChild(input);
        }

        input.value = value || "";
    }


    if (passportPhotoInput) {

        passportPhotoInput.addEventListener("change", function () {

            validateSelectedFile(
                passportPhotoInput,
                "passportPhotoError",
                "passportPhotoName"
            );

        });

    }


    if (signatureInput) {

        signatureInput.addEventListener("change", function () {

            validateSelectedFile(
                signatureInput,
                "signatureFileError",
                "signatureFileName"
            );

        });

    }


    if (aadhaarInput) {

        aadhaarInput.addEventListener("input", function () {

            this.value = this.value.replace(/\D/g, "").slice(0, 12);

        });

    }


    if (alternateMobileInput) {

        alternateMobileInput.addEventListener("input", function () {

            this.value = this.value.replace(/\D/g, "").slice(0, 10);

        });

    }


    /* =====================================================
       FORM SUBMISSION
       ===================================================== */

    enquiryForm.addEventListener(
        "submit",
        async function (event) {

            /*
             * Prevent the default submission temporarily
             * so validation can run first.
             */

            event.preventDefault();


            /* -------------------------------------------------
               VALIDATE
               ------------------------------------------------- */

            if (
                !validateForm()
            ) {

                const firstError =
                    document.querySelector(
                        ".input-error"
                    );


                if (firstError) {

                    firstError.focus();
                }


                return;
            }


            /* -------------------------------------------------
               VALIDATE DOCUMENT UPLOADS
               ------------------------------------------------- */

            const photoValid = validateSelectedFile(
                passportPhotoInput,
                "passportPhotoError",
                "passportPhotoName"
            );

            const signatureValid = validateSelectedFile(
                signatureInput,
                "signatureFileError",
                "signatureFileName"
            );

            if (!photoValid || !signatureValid) {
                const firstInvalidFile = !photoValid
                    ? passportPhotoInput
                    : signatureInput;

                if (firstInvalidFile) {
                    firstInvalidFile.focus();
                }

                return;
            }


            /* -------------------------------------------------
               CHECK APPS SCRIPT URL
               ------------------------------------------------- */

            if (
                !GOOGLE_SCRIPT_URL ||
                !GOOGLE_SCRIPT_URL.endsWith(
                    "/exec"
                )
            ) {

                alert(
                    "The enquiry system is not configured correctly."
                );


                return;
            }


            /* -------------------------------------------------
               ENCODE OPTIONAL DOCUMENTS FOR APPS SCRIPT
               ------------------------------------------------- */

            try {

                const passportFile =
                    passportPhotoInput && passportPhotoInput.files
                        ? passportPhotoInput.files[0]
                        : null;

                const signatureFile =
                    signatureInput && signatureInput.files
                        ? signatureInput.files[0]
                        : null;

                const passportBase64 = passportFile
                    ? await fileToBase64(passportFile)
                    : "";

                const signatureBase64 = signatureFile
                    ? await fileToBase64(signatureFile)
                    : "";

                setHiddenFieldValue(
                    "passportPhotoBase64",
                    passportBase64
                );

                setHiddenFieldValue(
                    "passportPhotoFileName",
                    passportFile ? passportFile.name : ""
                );

                setHiddenFieldValue(
                    "passportPhotoMimeType",
                    passportFile ? passportFile.type : ""
                );

                setHiddenFieldValue(
                    "signatureBase64",
                    signatureBase64
                );

                setHiddenFieldValue(
                    "signatureFileName",
                    signatureFile ? signatureFile.name : ""
                );

                setHiddenFieldValue(
                    "signatureMimeType",
                    signatureFile ? signatureFile.type : ""
                );

            }

            catch (fileError) {

                console.error(fileError);

                alert(
                    "Unable to process the selected document. Please select the files again."
                );

                return;
            }


            /* -------------------------------------------------
               RETURN URL
               ------------------------------------------------- */

            let returnUrl =
                window.location.href
                    .split("#")[0]
                    .split("?")[0];


            /* -------------------------------------------------
               SOURCE
               ------------------------------------------------- */

            addHiddenField(
                "source",
                "Facebook"
            );


            /* -------------------------------------------------
               RETURN URL
               ------------------------------------------------- */

            addHiddenField(
                "returnUrl",
                returnUrl
            );


            /* -------------------------------------------------
               DIRECT FORM SUBMISSION
               -------------------------------------------------

               This is the important part.

               The browser sends the form directly to
               Google Apps Script.

               There is:

               NO fetch()
               NO CORS
               NO iframe
               NO JSONP
               NO postMessage()
               NO polling

               Apps Script will save the enquiry and
               return the Thank You page containing
               the real Enquiry ID.
               ------------------------------------------------- */

            enquiryForm.method =
                "POST";


            enquiryForm.action =
                GOOGLE_SCRIPT_URL;


            enquiryForm.target =
                "_top";


            /* -------------------------------------------------
               SHOW LOADING STATE
               ------------------------------------------------- */

            setLoading(
                true
            );


            /* -------------------------------------------------
               NATIVE FORM SUBMISSION
               -------------------------------------------------

               We intentionally call the native HTML
               form submission method.

               This prevents the submit event from
               firing again.
               ------------------------------------------------- */

            HTMLFormElement
                .prototype
                .submit
                .call(
                    enquiryForm
                );

        }
    );


    /* =====================================================
       READY MESSAGE
       ===================================================== */

    console.log(
        "Nootech COmputer Centre Enquiry Form READY - DIRECT POST MODE"
    );
}


/* =========================================================
   START APPLICATION
   ========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeEnquiryForm
    );

}

else {

    initializeEnquiryForm();

}
