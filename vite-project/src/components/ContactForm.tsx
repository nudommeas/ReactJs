import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message cannot exceed 500 characters"),
  category: z.enum(["general", "support", "sales", "feedback"], {
    message: "Please select a category",
  }),
  newsletter: z.boolean().default(false),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange", // Validate on change for better UX
  });

  const messageLength = watch("message")?.length || 0;

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitError(null);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Contact form submitted:", data);
      setIsSubmitted(true);

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        reset();
      }, 5000);
    } catch (error) {
      setSubmitError("Failed to submit form. Please try again.");
    }
  };

  if (isSubmitted) {
    return (
      <div className="alert alert-success text-center" role="alert">
        <h4>Thank You! 🎉</h4>
        <p>
          Your message has been sent successfully. We'll get back to you soon!
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="mb-0">Contact Us</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit(onSubmit)}>
          {submitError && (
            <div className="alert alert-danger mb-3" role="alert">
              {submitError}
            </div>
          )}

          {/* Name Fields */}
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="firstName" className="form-label">
                  First Name *
                </label>
                <input
                  {...register("firstName")}
                  id="firstName"
                  type="text"
                  className={`form-control ${
                    errors.firstName ? "is-invalid" : ""
                  }`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <div className="invalid-feedback">
                    {errors.firstName.message}
                  </div>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="lastName" className="form-label">
                  Last Name *
                </label>
                <input
                  {...register("lastName")}
                  id="lastName"
                  type="text"
                  className={`form-control ${
                    errors.lastName ? "is-invalid" : ""
                  }`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <div className="invalid-feedback">
                    {errors.lastName.message}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Fields */}
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address *
                </label>
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email.message}</div>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label htmlFor="phone" className="form-label">
                  Phone Number
                </label>
                <input
                  {...register("phone")}
                  id="phone"
                  type="tel"
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  placeholder="+1234567890"
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone.message}</div>
                )}
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="mb-3">
            <label htmlFor="category" className="form-label">
              Category *
            </label>
            <select
              {...register("category")}
              id="category"
              className={`form-select ${errors.category ? "is-invalid" : ""}`}
            >
              <option value="">Select a category</option>
              <option value="general">General Inquiry</option>
              <option value="support">Technical Support</option>
              <option value="sales">Sales</option>
              <option value="feedback">Feedback</option>
            </select>
            {errors.category && (
              <div className="invalid-feedback">{errors.category.message}</div>
            )}
          </div>

          {/* Subject */}
          <div className="mb-3">
            <label htmlFor="subject" className="form-label">
              Subject *
            </label>
            <input
              {...register("subject")}
              id="subject"
              type="text"
              className={`form-control ${errors.subject ? "is-invalid" : ""}`}
              placeholder="Brief description of your inquiry"
            />
            {errors.subject && (
              <div className="invalid-feedback">{errors.subject.message}</div>
            )}
          </div>

          {/* Message */}
          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              Message *{" "}
              <small className="text-muted">({messageLength}/500)</small>
            </label>
            <textarea
              {...register("message")}
              id="message"
              rows={5}
              className={`form-control ${errors.message ? "is-invalid" : ""}`}
              placeholder="Please provide detailed information about your inquiry"
            />
            {errors.message && (
              <div className="invalid-feedback">{errors.message.message}</div>
            )}
          </div>

          {/* Newsletter Checkbox */}
          <div className="mb-3 form-check">
            <input
              {...register("newsletter")}
              className="form-check-input"
              type="checkbox"
              id="newsletter"
            />
            <label className="form-check-label" htmlFor="newsletter">
              Subscribe to our newsletter for updates and news
            </label>
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button
              className="btn btn-primary btn-lg"
              type="submit"
              disabled={isSubmitting || !isValid}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
