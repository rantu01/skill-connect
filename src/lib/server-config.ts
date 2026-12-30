import "server-only";

/**
 * Server-only config readers for integrations not yet enabled.
 * All values stay on the server; nothing here is imported by client components.
 */
export type ServerConfig = {
  metaBusinessId: string | null;
  hubspotPortalId: string | null;
  hubspotPrivateAppToken: string | null;
  metaTestEventCode: string | null;
};

function readServerEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

export function getServerConfig(): ServerConfig {
  return {
    metaBusinessId: readServerEnv("META_BUSINESS_ID"),
    hubspotPortalId: readServerEnv("HUBSPOT_PORTAL_ID"),
    hubspotPrivateAppToken: readServerEnv("HUBSPOT_PRIVATE_APP_TOKEN"),
    metaTestEventCode: readServerEnv("META_TEST_EVENT_CODE"),
  };
}
