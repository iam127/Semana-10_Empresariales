const InstituteCard = ({ institute }) => {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <img 
          src={institute.image} 
          className="card-img-top" 
          alt={institute.name}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title">{institute.name}</h5>
          <p className="card-text">{institute.description}</p>
        </div>
      </div>
    </div>
  );
};

export default InstituteCard;