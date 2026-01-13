import React from "react";
import "./People.css";

function People() {
  return (
    <div>
      <div className="people">
        <div className="EScontent">
          <div className="peoplecontent"></div>
          <p className="heading en">Our People</p>
          <div className="peopledata">
            <table class="table table-hover">
              <tbody>
                <tr>
                  <td>Prof. Ashok Jhunjhunwala</td>
                </tr>

                <tr>
                  <td>Dr. Kaushal Kumar Jha</td>
                </tr>
                <tr>
                  <td>Mr. Kannan Lakshminarayan</td>
                </tr>
                <tr>
                  <td>Dr. Sivakumar Subramanian</td>
                </tr>
                <tr>
                  <td>Ms. Sandhya Ravikumar</td>
                </tr>
                <tr>
                  <td>Mr. Jithendra Jain</td>
                </tr>
                <tr>
                  <td>Ms. Rima Kumari Jha</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default People;
