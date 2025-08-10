
const MyLocation = () => {
  return (
    <div className="h-[500px] max-w-full bg-blue-300">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15429.238686075872!2d121.0246171265017!3d14.80786821646099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397af001014b6c3%3A0xc88358fe833ab98a!2sLokal%20Garage!5e0!3m2!1sen!2sph!4v1754705603192!5m2!1sen!2sph"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default MyLocation;
