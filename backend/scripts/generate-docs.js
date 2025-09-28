#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const DOCS_DIR = path.join(__dirname, "../docs");
const ROUTES_DIR = path.join(DOCS_DIR, "routes");
const OUTPUT_FILE = path.join(DOCS_DIR, "openapi.json");

// Base OpenAPI specification
const baseSpec = {
  openapi: "3.0.0",
  info: {
    title: "Mini Invoicing Platform",
    version: "1.0.0",

    license: {
      name: "MIT",
      url: "https://opensource.org/licenses/MIT",
    },
  },
  servers: [
    {
      url: process.env.USER_SERVICE_DEV_URL || "http://localhost:5000",
      description: "Development server",
    },
  ],

  paths: {},
};

function generateOpenAPISpec() {
  console.log("🔄 Generating OpenAPI specification for Invoicing Platform...");

  try {
    // Read all YAML files from routes directory
    const routeFiles = fs
      .readdirSync(ROUTES_DIR)
      .filter((file) => file.endsWith(".yaml") || file.endsWith(".yml"));

    console.log(`📁 Found ${routeFiles.length} route files:`, routeFiles);

    // Combine all route paths
    for (const file of routeFiles) {
      const filePath = path.join(ROUTES_DIR, file);
      const yamlContent = fs.readFileSync(filePath, "utf8");

      try {
        const routeSpec = yaml.load(yamlContent);

        if (routeSpec && routeSpec.paths) {
          // Merge paths from this file
          Object.assign(baseSpec.paths, routeSpec.paths);
          console.log(
            `✅ Processed ${file} - Added ${
              Object.keys(routeSpec.paths).length
            } paths`
          );
        }

        // Merge additional schemas if they exist
        if (routeSpec && routeSpec.components && routeSpec.components.schemas) {
          Object.assign(
            baseSpec.components.schemas,
            routeSpec.components.schemas
          );
          console.log(`📋 Added schemas from ${file}`);
        }
      } catch (parseError) {
        console.warn(
          `⚠️  Warning: Could not parse ${file}:`,
          parseError.message
        );
      }
    }

    // Write the combined specification to openapi.json
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(baseSpec, null, 2));

    console.log(
      `✅ User Service OpenAPI specification generated successfully!`
    );
    console.log(`📊 Summary:`);
    console.log(`   - Output: ${OUTPUT_FILE}`);
  } catch (error) {
    console.error("❌ Error generating OpenAPI specification:", error);
    process.exit(1);
  }
}

// Run the generator
if (require.main === module) {
  generateOpenAPISpec();
}

module.exports = { generateOpenAPISpec };
