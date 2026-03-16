import Array "mo:core/Array";

actor {
  type Tea = {
    id : Nat;
    name : Text;
    category : Text;
    description : Text;
    imageUrl : Text;
  };

  module Tea {
    public func new(id : Nat, name : Text, category : Text, description : Text, imageUrl : Text) : Tea {
      {
        id;
        name;
        category;
        description;
        imageUrl;
      };
    };
  };

  let teas : [Tea] = [
    Tea.new(
      1,
      "Assam CTC",
      "Black Tea",
      "A strong black tea from Assam, known for its bold flavor and bright color.",
      "https://example.com/images/assam_ctc.jpg",
    ),
    Tea.new(
      2,
      "Darjeeling First Flush",
      "Darjeeling",
      "Delicate and floral tea from the first harvest of the year in Darjeeling.",
      "https://example.com/images/darjeeling_first_flush.jpg",
    ),
    Tea.new(
      3,
      "Green Tea",
      "Green Tea",
      "A classic green tea with a refreshing and grassy taste.",
      "https://example.com/images/green_tea.jpg",
    ),
    Tea.new(
      4,
      "Silver Needle White Tea",
      "White Tea",
      "Premium white tea with delicate silver-colored leaves.",
      "https://example.com/images/silver_needle_white_tea.jpg",
    ),
    Tea.new(
      5,
      "Masala Chai Blend",
      "Spiced Tea",
      "A fragrant blend of black tea and Indian spices.",
      "https://example.com/images/masala_chai_blend.jpg",
    ),
    Tea.new(
      6,
      "Black Diamond",
      "Premium Black Tea",
      "Our most powerful brew. A premium Assam CTC handpicked from high-altitude hills, delivering an intense, bold strength unlike any other. For those who demand the extraordinary.",
      "",
    ),
  ];

  public query ({ caller }) func getAllTeas() : async [Tea] {
    teas;
  };
};
