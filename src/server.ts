import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

// =======================
// TEAMS
// =======================
const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Kick Sauber", base: "Hinwil, Switzerland" },
  { id: 8, name: "RB Formula One Team", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },
  { id: 11, name: "Andretti Racing", base: "Indianapolis, USA" },
  { id: 12, name: "Porsche F1 Team", base: "Stuttgart, Germany" },
  { id: 13, name: "Audi Sport F1", base: "Neuburg, Germany" },
  { id: 14, name: "Cadillac F1 Team", base: "Detroit, United States" },
  { id: 15, name: "Toyota Gazoo Racing F1", base: "Toyota City, Japan" },
  { id: 16, name: "Honda Racing F1", base: "Tokyo, Japan" },
  { id: 17, name: "Ford Performance F1", base: "Michigan, United States" },
  { id: 18, name: "BMW Motorsport F1", base: "Munich, Germany" },
  { id: 19, name: "Alfa Romeo Racing Returns", base: "Milan, Italy" },
  { id: 20, name: "Lotus F1 Team", base: "Enstone, United Kingdom" },
];

// =======================
// DRIVERS
// =======================
const drivers = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 3, name: "Lando Norris", team: "McLaren" },
  { id: 4, name: "Charles Leclerc", team: "Ferrari" },
  { id: 5, name: "Sergio Perez", team: "Red Bull Racing" },
  { id: 6, name: "Carlos Sainz", team: "Ferrari" },
];

// =======================
// CARS
// =======================
const cars = [
  { id: 1, model: "MCL38", team: "McLaren", engine: "Mercedes" },
  { id: 2, model: "W15", team: "Mercedes", engine: "Mercedes" },
  { id: 3, model: "RB20", team: "Red Bull Racing", engine: "Honda RBPT" },
  { id: 4, model: "SF-24", team: "Ferrari", engine: "Ferrari" },
  { id: 5, model: "A524", team: "Alpine", engine: "Renault" },
  { id: 6, model: "AMR24", team: "Aston Martin", engine: "Mercedes" },
  { id: 7, model: "C44", team: "Kick Sauber", engine: "Ferrari" },
  { id: 8, model: "VCARB 01", team: "RB Formula One Team", engine: "Honda RBPT" },
  { id: 9, model: "FW46", team: "Williams", engine: "Mercedes" },
  { id: 10, model: "VF-24", team: "Haas", engine: "Ferrari" },
  { id: 11, model: "AR01", team: "Andretti Racing", engine: "Cadillac" },
  { id: 12, model: "Porsche 99X F1", team: "Porsche F1 Team", engine: "Porsche" },
  { id: 13, model: "Audi A1 F1", team: "Audi Sport F1", engine: "Audi" },
];

// =======================
// ROUTES
// =======================

// Teams
server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

// Drivers
server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

// Driver by ID
server.get("/drivers/:id", {
  schema: {
    params: {
      type: "object",
      properties: {
        id: { type: "string" },
      },
      required: ["id"],
    },
  },
}, async (request, response) => {
  const id = parseInt((request.params as { id: string }).id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) {
    response.type("application/json").code(404);
    return { message: "Driver Not Found" };
  }

  response.type("application/json").code(200);
  return { driver };
});

// Cars
server.get("/cars", async (request, response) => {
  response.type("application/json").code(200);
  return { cars };
});

// =======================
// START SERVER
// =======================
server.listen({ port: 3333 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server running at ${address}`);
});