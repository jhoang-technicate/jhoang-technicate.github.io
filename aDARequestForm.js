(function() {
function initGrievanceForm() {
    //build Grievance form
    let grievanceTemplate = `
        <style>
            .bd-6b2d5dad9d64b-control-group {
                display: block;
                margin-bottom: 24px;
            }
            .bd-6b2d5dad9d64b-control-label {
                float: left;
                width: 170px;
                padding-top: 5px;
                text-align: right;
            }
            .bd-6b2d5dad9d64b-controls {
                margin-left: 180px;
                padding-top: 5px;
            }
            #bd-6b2d5dad9d64b-grievanceForm.validated input:invalid,
            #bd-6b2d5dad9d64b-grievanceForm.validated select:invalid,
            #bd-6b2d5dad9d64b-raCameraForm.validated input:invalid,
            #bd-6b2d5dad9d64b-raCameraForm.validated select:invalid,
            #bd-6b2d5dad9d64b-raInterpreterForm.validated input:invalid,
            #bd-6b2d5dad9d64b-raInterpreterForm.validated select:invalid
            {
                border: 1px solid red;
            }
            .bd-6b2d5dad9d64b-required-label {
                color: red;
            }
        </style>
        <div id="bd-6b2d5dad9d64b-formSelector">
            <div>
                <label for="bd-6b2d5dad9d64b-RequestTypeID" class=""><span class="bd-6b2d5dad9d64b-required-label">*</span> Reasonable Accommodation Program Type:</label>
                <div style="padding: 10px 0;">
                    <span>
                        <select name="RequestTypeID" id="bd-6b2d5dad9d64b-RequestTypeID" required>
                            <option value="" selected="selected">Please Select...</option>
                            <option value="10000000">Grievance</option>
                            <option value="10000001">Reasonable Accommodation</option>
                            <option value="10000002">Audio/Video Recording Request</option>
                            <option value="10000003">Interpreting Service Request</option>
                        </select>
                    </span>
                </div>
            </div>
        </div>
        <hr />
        <form id="bd-6b2d5dad9d64b-grievanceForm" accept-charset="utf-8" style="display:none;">
            <h3 id="bd-6b2d5dad9d64b-grievanceFormTitle">Grievance</h3>
            <div>
                <h4>Requester Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-RequesterFirstName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Name:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="RequesterFirstName" value="" id="bd-6b2d5dad9d64b-RequesterFirstName" placeholder="First Name" required />
                        <input type="text" name="RequesterLastName" value="" id="bd-6b2d5dad9d64b-RequesterLastName" placeholder="Last Name" aria-label="Last Name" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-RequesterPhone" class="bd-6b2d5dad9d64b-control-label">Phone Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="tel" name="RequesterPhone" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-RequesterPhone" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-RequesterEmail" class="bd-6b2d5dad9d64b-control-label">Email:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="email" name="RequesterEmail" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-RequesterEmail" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span class="bd-6b2d5dad9d64b-required-label">*</span> Please provide either an email or phone number.
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label" for="bd-6b2d5dad9d64b-SubmitterDifferent">Is submitter different:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <select name="SubmitterDifferent" id="bd-6b2d5dad9d64b-SubmitterDifferent" required>
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </div>
                </div>
                <div id="bd-6b2d5dad9d64b-submitterDetails" style="display: none;">
                    <hr />
                    <h4>Submitter Information</h4>
                    <div class="bd-6b2d5dad9d64b-control-group">
                        <label for="bd-6b2d5dad9d64b-SubmitterFirstName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Name:</label>
                        <div class="bd-6b2d5dad9d64b-controls">
                            <input type="text" name="SubmitterFirstName" value="" id="bd-6b2d5dad9d64b-SubmitterFirstName" placeholder="First Name" />
                            <input type="text" name="SubmitterLastName" value="" id="bd-6b2d5dad9d64b-SubmitterLastName" placeholder="Last Name" aria-label="Last Name" />
                        </div>
                    </div>
                    <div class="bd-6b2d5dad9d64b-control-group">
                        <label for="bd-6b2d5dad9d64b-SubmitterPhone" class="bd-6b2d5dad9d64b-control-label">Phone Number:</label>
                        <div class="bd-6b2d5dad9d64b-controls">
                            <input type="tel" name="SubmitterPhone" class="bd-6b2d5dad9d64b-poc" data-submitter="1" value="" id="bd-6b2d5dad9d64b-SubmitterPhone" />
                        </div>
                    </div>
                    <div class="bd-6b2d5dad9d64b-control-group">
                        <label for="bd-6b2d5dad9d64b-SubmitterEmail" class="bd-6b2d5dad9d64b-control-label">Email:</label>
                        <div class="bd-6b2d5dad9d64b-controls">
                            <input type="email" name="SubmitterEmail" class="bd-6b2d5dad9d64b-poc" data-submitter="1" value="" id="bd-6b2d5dad9d64b-SubmitterEmail" />
                        </div>
                    </div>
                    <div class="bd-6b2d5dad9d64b-control-group">
                        <div class="bd-6b2d5dad9d64b-controls">
                            <span class="bd-6b2d5dad9d64b-required-label">*</span> Please provide either an email or phone number.
                        </div>
                    </div>
                    <div class="bd-6b2d5dad9d64b-control-group" style="margin-bottom: 10px;">
                        <label for="bd-6b2d5dad9d64b-SubmitterTitle" class="bd-6b2d5dad9d64b-control-label">Relationship to Requester:</label>
                        <div class="bd-6b2d5dad9d64b-controls">
                            <input type="text" name="SubmitterTitle" value="" id="bd-6b2d5dad9d64b-SubmitterTitle" />
                        </div>
                    </div><br />
                </div>
                <hr />
                <h4>Location Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-LocationAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Location:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="LocationAddress" value="" id="bd-6b2d5dad9d64b-LocationAddress" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-ActualAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Address:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="ActualAddress" value="" id="bd-6b2d5dad9d64b-ActualAddress" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> City/State/Zip:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="LocationCity" value="" id="bd-6b2d5dad9d64b-LocationCity" aria-label="City" required />
                        </span>
                        <span>
                            <select name="LocationState" id="bd-6b2d5dad9d64b-LocationState" aria-label="State" required>
                                <option value="AL">AL</option><option value="AK">AK</option><option value="AS">AS</option><option value="AZ">AZ</option><option value="AR">AR</option><option value="CA">CA</option><option value="CO">CO</option><option value="CT">CT</option><option value="DE">DE</option><option value="DC">DC</option><option value="FM">FM</option><option value="FL">FL</option><option value="GA">GA</option><option value="GU">GU</option><option value="HI">HI</option><option value="ID">ID</option><option value="IL">IL</option><option value="IN">IN</option><option value="IA">IA</option><option value="KS">KS</option><option value="KY">KY</option><option value="LA">LA</option><option value="ME">ME</option><option value="MH">MH</option><option value="MD">MD</option><option value="MA">MA</option><option value="MI">MI</option><option value="MN">MN</option><option value="MS">MS</option><option value="MO">MO</option><option value="MT">MT</option><option value="NE">NE</option><option value="NV">NV</option><option value="NH">NH</option><option value="NJ">NJ</option><option value="NM">NM</option><option value="NY">NY</option><option value="NC">NC</option><option value="ND">ND</option><option value="MP">MP</option><option value="OH">OH</option><option value="OK">OK</option><option value="OR">OR</option><option value="PW">PW</option><option value="PA">PA</option><option value="PR">PR</option><option value="RI">RI</option><option value="SC">SC</option><option value="SD">SD</option><option value="TN">TN</option><option value="TX">TX</option><option value="UT">UT</option><option value="VT">VT</option><option value="VI">VI</option><option value="VA">VA</option><option value="WA">WA</option><option value="WV">WV</option><option value="WI">WI</option><option value="WY">WY</option>                            </select>
                        </span>
                        <span>
                            <input type="text" name="LocationZip" pattern="^[0-9]{5}(?:-[0-9]{4})?$" value="" id="bd-6b2d5dad9d64b-LocationZip" aria-label="ZIP Code" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-LocationNote" class="bd-6b2d5dad9d64b-control-label">Location Notes:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <textarea name="LocationNote" cols="40" rows="3" id="bd-6b2d5dad9d64b-LocationNote"></textarea>
                    </div>
                </div>
                <hr />
                <h4>Request Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label" for="bd-6b2d5dad9d64b-ADAGrievance">Is this ADA-related:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <select name="ADAGrievance" id="bd-6b2d5dad9d64b-ADAGrievance" required>
                            <option value="-1">Undetermined</option>
                            <option value="0">No</option>
                            <option value="1">Yes</option>
                        </select>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label" for="bd-6b2d5dad9d64b-IncidentDate">Date of Incident:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="date" size="16" name="IncidentDate" id="bd-6b2d5dad9d64b-IncidentDate" />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-RequestReason" class="bd-6b2d5dad9d64b-control-label">Nature of Request:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <textarea name="RequestReason" cols="40" rows="3" id="bd-6b2d5dad9d64b-RequestReason"></textarea>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-Notes" class="bd-6b2d5dad9d64b-control-label">Notes:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <textarea name="Notes" cols="40" rows="3" id="bd-6b2d5dad9d64b-Notes"></textarea>
                    </div>
                </div>
            </div>
            <div>
                <button id="bd-6b2d5dad9d64b-grievanceFormSubmitBtn">Submit</button>
            </div>
        </form>
        <form id="bd-6b2d5dad9d64b-raCameraForm" accept-charset="utf-8" style="display:none;">
            <h3>Audio/Video Recording Request</h3>
            <div>
                <p>Consistent with La. R.S. 17:1948, a parent or legal guardian may request the installation of an audio and video camera in a special education self-contained classroom or other special education setting. For more information, please visit the Exceptional Student Services webpage. This request will be in effect for one academic year.</p>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-AcademicYear" class="bd-6b2d5dad9d64b-control-label">Year:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000479" value="" id="bd-6b2d5dad9d64b-raCameraForm-AcademicYear" />
                    </div>
                </div>
                <h3>Requestor Information:</h3>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-RequesterFirstName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Name:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="RequesterFirstName" value="" id="bd-6b2d5dad9d64b-raCameraForm-RequesterFirstName" placeholder="First Name" required />
                        <input type="text" name="RequesterLastName" value="" id="bd-6b2d5dad9d64b-raCameraForm-RequesterLastName" placeholder="Last Name" aria-label="Last Name" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-RequesterPhone" class="bd-6b2d5dad9d64b-control-label">Phone Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="tel" name="RequesterPhone" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-raCameraForm-RequesterPhone" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-RequesterEmail" class="bd-6b2d5dad9d64b-control-label">Email:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="email" name="RequesterEmail" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-raCameraForm-RequesterEmail" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span class="bd-6b2d5dad9d64b-required-label">*</span> Please provide either an email or phone number.
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label" for="bd-6b2d5dad9d64b-RelationshipToChild">Relationship to child:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <select name="cf_10000484" id="bd-6b2d5dad9d64b-RelationshipToChild" required>
                            <option value="Parents">Parent(s)</option>
                            <option value="Legal Guardians">Legal Guardian(s)</option>
                            <option value="Adult Student">Adult Student</option>
                        </select>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-ChildName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Child's full name:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000482" value="" id="bd-6b2d5dad9d64b-raCameraForm-ChildName" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-Dob" class="bd-6b2d5dad9d64b-control-label">Date of Birth:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="date" size="16" name="cf_10000483" value="" id="bd-6b2d5dad9d64b-raCameraForm-Dob" />
                    </div>
                </div>
                <h3>School Information:</h3>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-LocationAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> School:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="LocationAddress" value="" id="bd-6b2d5dad9d64b-raCameraForm-LocationAddress" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-ActualAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Address:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="ActualAddress" value="" id="bd-6b2d5dad9d64b-raCameraForm-ActualAddress" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> City/State/Zip:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="LocationCity" value="" id="bd-6b2d5dad9d64b-raCameraForm-LocationCity" aria-label="City" required />
                        </span>
                        <span>
                            <select name="LocationState" id="bd-6b2d5dad9d64b-raCameraForm-LocationState" aria-label="State" required>
                                <option value="AL">AL</option><option value="AK">AK</option><option value="AS">AS</option><option value="AZ">AZ</option><option value="AR">AR</option><option value="CA">CA</option><option value="CO">CO</option><option value="CT">CT</option><option value="DE">DE</option><option value="DC">DC</option><option value="FM">FM</option><option value="FL">FL</option><option value="GA">GA</option><option value="GU">GU</option><option value="HI">HI</option><option value="ID">ID</option><option value="IL">IL</option><option value="IN">IN</option><option value="IA">IA</option><option value="KS">KS</option><option value="KY">KY</option><option value="LA">LA</option><option value="ME">ME</option><option value="MH">MH</option><option value="MD">MD</option><option value="MA">MA</option><option value="MI">MI</option><option value="MN">MN</option><option value="MS">MS</option><option value="MO">MO</option><option value="MT">MT</option><option value="NE">NE</option><option value="NV">NV</option><option value="NH">NH</option><option value="NJ">NJ</option><option value="NM">NM</option><option value="NY">NY</option><option value="NC">NC</option><option value="ND">ND</option><option value="MP">MP</option><option value="OH">OH</option><option value="OK">OK</option><option value="OR">OR</option><option value="PW">PW</option><option value="PA">PA</option><option value="PR">PR</option><option value="RI">RI</option><option value="SC">SC</option><option value="SD">SD</option><option value="TN">TN</option><option value="TX">TX</option><option value="UT">UT</option><option value="VT">VT</option><option value="VI">VI</option><option value="VA">VA</option><option value="WA">WA</option><option value="WV">WV</option><option value="WI">WI</option><option value="WY">WY</option>                            </select>
                        </span>
                        <span>
                            <input type="text" name="LocationZip" pattern="^[0-9]{5}(?:-[0-9]{4})?$" value="" id="bd-6b2d5dad9d64b-raCameraForm-LocationZip" aria-label="ZIP Code" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-Grade" class="bd-6b2d5dad9d64b-control-label">Grade:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000485" value="" id="bd-6b2d5dad9d64b-raCameraForm-Grade" />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-RoomNumber" class="bd-6b2d5dad9d64b-control-label">Classroom / Room Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000481" value="" id="bd-6b2d5dad9d64b-raCameraForm-RoomNumber" />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raCameraForm-Teacher" class="bd-6b2d5dad9d64b-control-label">Teacher's name:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000486" value="" id="bd-6b2d5dad9d64b-raCameraForm-Teacher" />
                    </div>
                </div>
                <input type="hidden" name="ADAGrievance" value="1" />
            </div>
            <div>
                <button id="bd-6b2d5dad9d64b-raCameraSubmitBtn">Submit</button>
            </div>
            <hr />
            <ul>
                <li>This request is valid only for the school year indicated above. A new request must be submitted for any subsequent school years on a yearly basis.</li>
                <li>An acknowledgement letter will be sent to you within 5-7 days of receipt of the request.</li>
                <li>A Notice of acceptance or denial will be sent to you within ten (10) days.</li>
                <li>Please submit this form to the DDR utilizing the district's website/system.</li>
                <li>We will strive to install the camera within 30 days of the approved request under normal circumstances. The district will reach out to you to discuss requests made late in the school year for timelines and options</li>
            </ul>
        </form>
        <form id="bd-6b2d5dad9d64b-raInterpreterForm" accept-charset="utf-8" style="display:none;">
            <input type="hidden" name="SubmitterDifferent" value="yes" />
            <h3>Interpreting Service Request</h3>
            <div>
                <h4>Requester Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-RequesterFirstName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Name:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="RequesterFirstName" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-RequesterFirstName" placeholder="First Name" required />
                        <input type="text" name="RequesterLastName" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-RequesterLastName" placeholder="Last Name" aria-label="Last Name" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-RequesterPhone" class="bd-6b2d5dad9d64b-control-label">Phone Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="tel" name="RequesterPhone" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-RequesterPhone" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-RequesterEmail" class="bd-6b2d5dad9d64b-control-label">Email:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="email" name="RequesterEmail" class="bd-6b2d5dad9d64b-poc" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-RequesterEmail" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span class="bd-6b2d5dad9d64b-required-label">*</span> Please provide either an email or phone number.
                    </div>
                </div>
                <h4>Contact Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterFirstName" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Contact Person/Doctor:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="SubmitterFirstName" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterFirstName" placeholder="First Name" required />
                        <input type="text" name="SubmitterLastName" value="" id="bd-6b2d5dad9d64b-SubmitterLastName" placeholder="Last Name" aria-label="Last Name" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterPhone" class="bd-6b2d5dad9d64b-control-label">Contact Phone:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="tel" name="SubmitterPhone" class="bd-6b2d5dad9d64b-poc" data-submitter="1" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterPhone" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterEmail" class="bd-6b2d5dad9d64b-control-label">Contact Email:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="email" name="SubmitterEmail" class="bd-6b2d5dad9d64b-poc" data-submitter="1" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-SubmitterEmail" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span class="bd-6b2d5dad9d64b-required-label">*</span> Please provide either an email or phone number.
                    </div>
                </div>
                <h4>Location Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-LocationAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Location:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="LocationAddress" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-LocationAddress" required />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-ActualAddress" class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> Address:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="ActualAddress" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-ActualAddress" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label class="bd-6b2d5dad9d64b-control-label"><span class="bd-6b2d5dad9d64b-required-label">*</span> City/State/Zip:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <span>
                            <input type="text" name="LocationCity" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-LocationCity" aria-label="City" required />
                        </span>
                        <span>
                            <select name="LocationState" id="bd-6b2d5dad9d64b-raInterpreterForm-LocationState" aria-label="State" required>
                                <option value="AL">AL</option><option value="AK">AK</option><option value="AS">AS</option><option value="AZ">AZ</option><option value="AR">AR</option><option value="CA">CA</option><option value="CO">CO</option><option value="CT">CT</option><option value="DE">DE</option><option value="DC">DC</option><option value="FM">FM</option><option value="FL">FL</option><option value="GA">GA</option><option value="GU">GU</option><option value="HI">HI</option><option value="ID">ID</option><option value="IL">IL</option><option value="IN">IN</option><option value="IA">IA</option><option value="KS">KS</option><option value="KY">KY</option><option value="LA">LA</option><option value="ME">ME</option><option value="MH">MH</option><option value="MD">MD</option><option value="MA">MA</option><option value="MI">MI</option><option value="MN">MN</option><option value="MS">MS</option><option value="MO">MO</option><option value="MT">MT</option><option value="NE">NE</option><option value="NV">NV</option><option value="NH">NH</option><option value="NJ">NJ</option><option value="NM">NM</option><option value="NY">NY</option><option value="NC">NC</option><option value="ND">ND</option><option value="MP">MP</option><option value="OH">OH</option><option value="OK">OK</option><option value="OR">OR</option><option value="PW">PW</option><option value="PA">PA</option><option value="PR">PR</option><option value="RI">RI</option><option value="SC">SC</option><option value="SD">SD</option><option value="TN">TN</option><option value="TX">TX</option><option value="UT">UT</option><option value="VT">VT</option><option value="VI">VI</option><option value="VA">VA</option><option value="WA">WA</option><option value="WV">WV</option><option value="WI">WI</option><option value="WY">WY</option>
                            </select>
                        </span>
                        <span>
                            <input type="text" name="LocationZip" pattern="^[0-9]{5}(?:-[0-9]{4})?$" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-LocationZip" aria-label="ZIP Code" required />
                        </span>
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-FloorNumber" class="bd-6b2d5dad9d64b-control-label">Floor Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000480" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-FloorNumber" />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-RoomNumber" class="bd-6b2d5dad9d64b-control-label">Suite Number:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000481" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-RoomNumber" />
                    </div>
                </div>
                <h4>Client Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-ChildName" class="bd-6b2d5dad9d64b-control-label">Client/Patient:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="text" name="cf_10000482" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-ChildName" />
                    </div>
                </div>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-Dob" class="bd-6b2d5dad9d64b-control-label">Date of Birth:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <input type="date" size="16" name="cf_10000483" value="" id="bd-6b2d5dad9d64b-raInterpreterForm-Dob" />
                    </div>
                </div>
                <h4>Additional Information</h4>
                <div class="bd-6b2d5dad9d64b-control-group">
                    <label for="bd-6b2d5dad9d64b-raInterpreterForm-Notes" class="bd-6b2d5dad9d64b-control-label">Notes:</label>
                    <div class="bd-6b2d5dad9d64b-controls">
                        <textarea name="Notes" cols="40" rows="3" id="bd-6b2d5dad9d64b-raInterpreterForm-Notes"></textarea>
                    </div>
                </div>
                <input type="hidden" name="ADAGrievance" value="1" />
            </div>
            <div>
                <button id="bd-6b2d5dad9d64b-raInterpreterSubmitBtn">Submit</button>
            </div>
        </form>
    `;
    document.getElementById("bd-grievance").innerHTML = grievanceTemplate;

    //add listeners
    document.getElementById("bd-6b2d5dad9d64b-RequestTypeID").addEventListener("change", swapGrievanceForms);
    document.getElementById("bd-6b2d5dad9d64b-grievanceFormSubmitBtn").addEventListener("click", submitGrievanceForm);
    document.getElementById("bd-6b2d5dad9d64b-raCameraSubmitBtn").addEventListener("click", submitGrievanceForm);
    document.getElementById("bd-6b2d5dad9d64b-raInterpreterSubmitBtn").addEventListener("click", submitGrievanceForm);
    document.getElementById("bd-6b2d5dad9d64b-SubmitterDifferent").addEventListener("change", submitterDifferent);
    const pocFields = document.querySelectorAll('.bd-6b2d5dad9d64b-poc');
    for (let i = 0; i < pocFields.length; i++) {
        pocFields[i].addEventListener('change', requesterPhoneEmailValidation);
    }
}
initGrievanceForm();

function submitGrievanceForm(e) {
    e.preventDefault();

    const selectedForm = document.getElementById("bd-6b2d5dad9d64b-RequestTypeID").value;
    let formId = false;

    if (selectedForm == 10000000 || selectedForm == 10000001) {
        formId = "grievanceForm";
    } else if (selectedForm == 10000002) {
        formId = "raCameraForm";
    } else if (selectedForm == 10000003) {
        formId = "raInterpreterForm";
    }

    if (!formId) {
        return;
    }

    const form = document.getElementById("bd-6b2d5dad9d64b-" + formId);
    form.classList.add('validated');
    if (form.checkValidity()) {
        const formFields = document.getElementById("bd-6b2d5dad9d64b-" + formId).elements;
        const selectedForm = document.getElementById("bd-6b2d5dad9d64b-RequestTypeID").value;
        let postObj = { RequestTypeID: selectedForm };
        let customFields = {};
        for (let i = 0; i < formFields.length; i++) {
            const item = formFields.item(i);
            if (item.name) {
                if (item.name.startsWith('cf_')) {
                    customFields[item.name.substring(3)] = item.value;
                } else {
                    postObj[item.name] = item.value;
                }
            }
        }
        if (Object.keys(customFields).length > 0) {
            postObj.ExtraData = { Custom: customFields };
        }

        //POST to BlueDAG API
        var xhr = new XMLHttpRequest();
        xhr.responseType = "json";
        xhr.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    document.getElementById("bd-grievance").innerHTML = "Your grievance has been submitted.";
                } else {
                    let failureContent = "An error occurred while submitting your grievance. Please try again later. <button onclick=\"window.location.reload()\">Retry</button>";
                    document.getElementById("bd-grievance").innerHTML = failureContent;
                }
            }
        };
        xhr.open("POST", "https:\/\/api.staging.bluedag.com\/js\/grievance\/submit?jsAuth=WFqJL62tPudzc3oQyYVF8qgRiZhcSMlfBuEkZHKiS1ebxpTwcSjFJphloQrpnrkG");
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send(JSON.stringify(postObj));

        document.getElementById("bd-grievance").innerHTML = "Submitting your grievance...";
    } else {
        console.log("Form validation failed. Ensure all required form fields are completed.");
    }
}

function submitterDifferent(e) {
    const isSubmitterDifferent = e.target.value;
    if (typeof isSubmitterDifferent !== "undefined") {
        let submitterFields = document.getElementById("bd-6b2d5dad9d64b-submitterDetails");
        if (typeof submitterFields !== "undefined") {
            const submitterEmail = document.getElementById("bd-6b2d5dad9d64b-SubmitterEmail");
            const submitterPhone = document.getElementById("bd-6b2d5dad9d64b-SubmitterPhone");
            const submitterFirstName = document.getElementById("bd-6b2d5dad9d64b-SubmitterFirstName");
            const submitterLastName = document.getElementById("bd-6b2d5dad9d64b-SubmitterLastName");
            if (isSubmitterDifferent == "yes") {
                submitterFields.style.display = "block";
                submitterFirstName.setAttribute('required', true);
                submitterLastName.setAttribute('required', true);
                submitterEmail.setAttribute('required', true);
                submitterPhone.setAttribute('required', true);
            } else {
                submitterFields.style.display = "none";
                submitterFirstName.removeAttribute('required');
                submitterLastName.removeAttribute('required');
                submitterEmail.removeAttribute('required');
                submitterPhone.removeAttribute('required');
            }
        }
    }
}

function requesterPhoneEmailValidation(e) {
    const type = e.target.dataset.submitter ? "Submitter" : "Requester";
    const formId = e.target.closest('form').getAttribute('id');
    const form = document.querySelector('#' + formId);
    const email = form.querySelector('[name="'+type+'Email"]');
    const phone = form.querySelector('[name="'+type+'Phone"]');

    if (email.value.trim()) {
        phone.removeAttribute('required');
        email.setAttribute('required', true);
    } else if (phone.value.trim()) {
        email.removeAttribute('required');
        phone.setAttribute('required', true);
    } else {
        email.setAttribute('required', true);
        phone.setAttribute('required', true);
    }
}

function swapGrievanceForms() {
    //get forms
    const grievanceForm = document.getElementById("bd-6b2d5dad9d64b-grievanceForm");
    const cameraForm = document.getElementById("bd-6b2d5dad9d64b-raCameraForm");
    const interpreterForm = document.getElementById("bd-6b2d5dad9d64b-raInterpreterForm");

    //get the value of the request type
    const selectedValue = document.getElementById("bd-6b2d5dad9d64b-RequestTypeID").value;

    if (typeof selectedValue === "undefined") {
        return;
    }

    grievanceForm.style.display = "none";
    cameraForm.style.display = "none";
    interpreterForm.style.display = "none";

    //show and hide the correct form
    if (selectedValue == 10000000 || selectedValue == 10000001) {
        document.getElementById("bd-6b2d5dad9d64b-grievanceFormTitle").innerHTML = selectedValue == 10000000 ? "Grievance" : "Reasonable Accommodation";
        grievanceForm.style.display = "block";
    } else if (selectedValue == 10000002) {
        cameraForm.style.display = "block";
    } else if (selectedValue == 10000003) {
        interpreterForm.style.display = "block";
    }
}
})();
