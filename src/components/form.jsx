import React from 'react';

const Form = () => {
    return (
        <div class="col-md-6">
            <div className="mb-3">
                <label htmlFor="exampleFormControlInput1" className="form-label">
                    Id
                </label>
                <input
                    type="Number"
                    className="form-control"
                    id="exampleFormControlInput1"
                    placeholder="4444"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="exampleFormControlInput1" className="form-label">
                    Image
                </label>
                <input
                    type="image"
                    className="form-control"
                    id="exampleFormControlInput1"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="exampleFormControlInput1" className="form-label">
                    Name
                </label>
                <input
                    type="name"
                    className="form-control"
                    id="exampleFormControlInput1"
                    placeholder="name"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="exampleFormControlInput1" className="form-label">
                    Email address
                </label>
                <input
                    type="email"
                    className="form-control"
                    id="exampleFormControlInput1"
                    placeholder="name@example.com"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="exampleFormControlInput1" className="form-label">
                    Phone
                </label>
                <input
                    type="number"
                    className="form-control"
                    id="exampleFormControlInput1"
                    placeholder="123456789"
                />
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>

        </div>
    );
};

export default Form;