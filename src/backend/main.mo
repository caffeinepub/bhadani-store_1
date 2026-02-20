import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type ProductId = Nat;

  type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    price : Nat;
    image : ?Storage.ExternalBlob;
  };

  let products = Map.empty<ProductId, Product>();
  var nextProductId = 0;

  func getNextProductId() : ProductId {
    let id = nextProductId;
    nextProductId += 1;
    id;
  };

  public shared ({ caller }) func createProduct(name : Text, description : Text, price : Nat, image : ?Storage.ExternalBlob) : async ProductId {
    if (name.isEmpty()) {
      Runtime.trap("Product name cannot be empty");
    };

    let id = getNextProductId();
    let product : Product = {
      id;
      name;
      description;
      price;
      image;
    };

    products.add(id, product);
    id;
  };

  public shared ({ caller }) func updateProduct(id : ProductId, name : Text, description : Text, price : Nat, image : ?Storage.ExternalBlob) : async () {
    switch (products.get(id)) {
      case (null) {
        Runtime.trap("Product not found");
      };
      case (?_) {
        if (name.isEmpty()) {
          Runtime.trap("Product name cannot be empty");
        };

        let updatedProduct = {
          id;
          name;
          description;
          price;
          image;
        };

        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : ProductId) : async () {
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found");
    };

    products.remove(id);
  };

  public query ({ caller }) func getProduct(id : ProductId) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func listProducts() : async [Product] {
    Array.fromIter(products.values());
  };
};
