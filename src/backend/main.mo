import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Movie Data Types
  type MovieId = Nat;

  type Movie = {
    id : Nat;
    title : Text;
    description : Text;
    category : Text;
    year : Nat;
    rating : Text;
    trailerYoutubeId : Text;
    posterUrl : Text;
  };

  module Movie {
    public func compare(movie1 : Movie, movie2 : Movie) : Order.Order {
      Nat.compare(movie1.id, movie2.id);
    };
  };

  let seededMovies : [Movie] = [
    {
      id = 0;
      title = "Rocket Boys";
      description = "A series chronicling the story of India's first scientists and the country's journey to self-reliance in science and technology.";
      category = "Science";
      year = 2022;
      rating = "7.7/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=CJFbKljLhKU";
      posterUrl = "https://example.com/rocket_boys.jpg";
    },
    {
      id = 1;
      title = "Rocketry: The Nambi Effect";
      description = "A biographical drama based on the life of Nambi Narayanan, a former scientist and aerospace engineer of the Indian Space Research Organisation.";
      category = "Science";
      year = 2022;
      rating = "8.9/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=IYf8-Jn2NR4";
      posterUrl = "https://example.com/rocketry.jpg";
    },
    {
      id = 2;
      title = "Mission Mangal";
      description = "A gripping science drama based on the true story of India's Mars Orbiter Mission (MOM).";
      category = "Science";
      year = 2019;
      rating = "6.5/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=4K2F3c5-JmA";
      posterUrl = "https://example.com/mission_mangal.jpg";
    },
    {
      id = 3;
      title = "Oppenheimer";
      description = "A biographical drama about J. Robert Oppenheimer, the theoretical physicist behind the development of the atomic bomb.";
      category = "Science";
      year = 2023;
      rating = "9.0/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=uYPbbksJxIg";
      posterUrl = "https://example.com/oppenheimer.jpg";
    },
    {
      id = 4;
      title = "Interstellar";
      description = "A science fiction epic that explores the possibilities of space travel and the survival of humanity.";
      category = "Science";
      year = 2014;
      rating = "8.6/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=zSWdZVtXT7E";
      posterUrl = "https://example.com/interstellar.jpg";
    },
    {
      id = 5;
      title = "The Martian";
      description = "A gripping tale of survival on Mars, based on the novel by Andy Weir.";
      category = "Science";
      year = 2015;
      rating = "8.0/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=ej3ioOneTy8";
      posterUrl = "https://example.com/the_martian.jpg";
    },
    {
      id = 6;
      title = "Gravity";
      description = "A visually stunning space thriller that follows the story of astronauts stranded in orbit after their space shuttle is destroyed.";
      category = "Space";
      year = 2013;
      rating = "7.7/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=OiTiKOy59o4";
      posterUrl = "https://example.com/gravity.jpg";
    },
    {
      id = 7;
      title = "Hidden Figures";
      description = "A compelling drama based on the true story of African-American mathematicians who played a crucial role in NASA's space program.";
      category = "Science";
      year = 2016;
      rating = "7.8/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=RK8xHq6dfAo";
      posterUrl = "https://example.com/hidden_figures.jpg";
    },
    {
      id = 8;
      title = "Contact";
      description = "A thought-provoking science fiction film that explores the possibility of extraterrestrial life and interstellar communication.";
      category = "Science";
      year = 1997;
      rating = "7.4/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=dS9zFhDQ5-k";
      posterUrl = "https://example.com/contact.jpg";
    },
    {
      id = 9;
      title = "Apollo 13";
      description = "A gripping account of the ill-fated Apollo 13 mission and the heroic efforts to bring the crew safely back to Earth.";
      category = "Space";
      year = 1995;
      rating = "7.6/10";
      trailerYoutubeId = "https://www.youtube.com/watch?v=KtEIMC58sZo";
      posterUrl = "https://example.com/apollo_13.jpg";
    },
  ];

  let movies = Map.fromIter<MovieId, Movie>(seededMovies.map(func(m) { (m.id, m) }).values());

  // Movie query functions - accessible to all users including guests
  public query ({ caller }) func getAllMovies() : async [Movie] {
    movies.values().toArray().sort();
  };

  public query ({ caller }) func getMoviesByCategory(category : Text) : async [Movie] {
    movies.values().toArray().filter(func(m) { Text.equal(m.category, category) }).sort();
  };
};
