export default function OrderSuccessHeader() {
  return (
    <header className="bg-primary text-on-primary px-6 sm:px-10 py-10 text-center flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
        <span
          className="material-symbols-outlined text-headline-lg"
          aria-hidden="true"
        >
          check_circle
        </span>
      </div>
      <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg text-on-primary text-balance">
        Your Order Has Been Placed!
      </h1>
      <p className="font-body text-body-lg text-primary-container">
        Thank you for ordering from SAVORÉ.
      </p>
    </header>
  );
}
