import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

actor {
  type Inquiry = {
    timestamp : Int;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Int.compare(inquiry1.timestamp, inquiry2.timestamp);
    };
  };

  let inquiries = Map.empty<Nat, Inquiry>();

  var nextInquiryId = 0;

  let adminId = "ocrpm-uqaaa-aaaap-abrla-cai";

  func getNextInquiryId() : Nat {
    let id = nextInquiryId;
    nextInquiryId += 1;
    id;
  };

  func isAdmin(caller : Principal) : Bool {
    caller.toText() == adminId;
  };

  func getInquiryInternal(id : Nat) : Inquiry {
    switch (inquiries.get(id)) {
      case (null) { Runtime.trap("Inquiry does not exist") };
      case (?inquiry) { inquiry };
    };
  };

  public query ({ caller }) func getInquiryCount() : async Nat {
    inquiries.size();
  };

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, phone : Text, message : Text) : async () {
    let inquiryId = getNextInquiryId();
    let inquiry : Inquiry = {
      timestamp = 1716634652000000000;
      name;
      email;
      phone;
      message;
    };
    inquiries.add(inquiryId, inquiry);
  };

  public query ({ caller }) func getInquiry(inquiryId : Nat) : async Inquiry {
    assert (isAdmin(caller));
    getInquiryInternal(inquiryId);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    assert (isAdmin(caller));
    inquiries.values().toArray().sort().reverse();
  };
};
