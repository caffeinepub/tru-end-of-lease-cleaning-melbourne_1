import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Submission = {
    id : Text;
    name : Text;
    email : Text;
    phone : Text;
    service : Text;
    message : Text;
    timestamp : Int;
  };

  module Submission {
    public func toText(submission : Submission) : Text {
      submission.id;
    };
  };

  let submissions = Map.empty<Text, Submission>();

  public shared ({ caller }) func submitEnquiry(id : Text, name : Text, email : Text, phone : Text, service : Text, message : Text, timestamp : Int) : async Text {
    if (submissions.containsKey(id)) { Runtime.trap("Submission with this id already exists. ") };

    let newSubmission : Submission = {
      id;
      name;
      email;
      phone;
      service;
      message;
      timestamp;
    };

    submissions.add(id, newSubmission);
    id;
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray();
  };
};
