import type { CompositionNode } from "./CompositionTree";
import type { ExplorerTableProps } from "./ExplorerTable";

export const loginSourceRevision = "4e3a132d24166e3f79e8fbaec026c3ee7e0ee783";
type Category = "Foundation" | "Shared" | "Features";
type Prop = readonly [name: string, type: string, required: string, defaultValue: string];
type Dependency = readonly [name: string, source: string, type: string];
type Reference = readonly [name: string, category: string];
type RouteReference = readonly [route: string, through: string];

interface ComponentRecord {
  id: string;
  name: string;
  category: Category;
  owner: string;
  source: string;
  description: string;
  visibility: "Public" | "Private";
  props: readonly Prop[];
  composition: CompositionNode;
  dependencies: readonly Dependency[];
  usedBy: readonly Reference[];
  routes: readonly RouteReference[];
}

const node = (id: string, label: string, children?: readonly CompositionNode[]): CompositionNode => ({ id, label, kind: "component", children });
const slot = (id: string, label: string): CompositionNode => ({ id, label, kind: "slot" });
const internal = (name: string, source: string): Dependency => [name, source, "Internal"];
const spectrum = (name: string): Dependency => [name, "@react-spectrum/s2", "External"];
const hook = (name: string, source: string): Dependency => [name, source, "Hook"];
const loginRoute = (through: string): readonly RouteReference[] => [["/login", through]];
const authRoutes = (through: string): readonly RouteReference[] => [["/login", through], ["/onboarding", through], ["/onboarding/status", through]];
const formHeaderRoutes: readonly RouteReference[] = [["/login", "Login / Form"], ["/onboarding", "Onboarding / Form"]];
const auth = "src/components/Auth/";
const login = "src/components/Login/";
const layout = "src/components/Layout/";
const cb = "(value: string) => void";
const boolCb = "(value: boolean) => void";

export const loginComponents: readonly ComponentRecord[] = [
  {
    id: "layout", name: "Layout", category: "Foundation", owner: "Layout", source: layout + "Layout.tsx", visibility: "Public",
    description: "App Frame variant selector; /login uses content-only without ContentArea, Navbar or AppSideNav.",
    props: [["variant", '"content-only" | "header-only" | "header-side"', "Yes", "None"], ["children", "ReactNode", "Yes", "None"], ["contentLayout", "ContentAreaLayout", "No", "None"], ["secondaryContent", "ReactNode", "No", "None"], ["contentGuides", "boolean", "No", "None"], ["contentBackground", '"base" | "layer-1"', "No", "None"], ["sideNav", "LayoutSideNavProps (header-side only)", "No", "{}"]],
    composition: node("layout-root", "Layout (content-only)", [node("layout-shell", "AppShell", [slot("layout-children", "children: Login")])]),
    dependencies: [internal("AppShell", "Layout"), internal("ContentArea (conditional, not rendered on /login)", "Layout"), internal("AppSideNav / AppSideNavTrigger (conditional)", "AppSideNav"), hook("useAppSideNavState", "AppSideNav")],
    usedBy: [], routes: [...authRoutes("page.tsx"), ["/explorer", "ExplorerFrame"]],
  },
  {
    id: "app-shell", name: "AppShell", category: "Foundation", owner: "Layout", source: layout + "AppShell.tsx", visibility: "Public",
    description: "Shared viewport and background wrapper; hideNavbar is true for /login.",
    props: [["children", "ReactNode", "Yes", "None"], ["navigationTrigger", "ReactNode", "No", "None"], ["className", "string", "No", '""'], ["hideNavbar", "boolean", "No", "false"], ["hideNavbarOnMobile", "boolean", "No", "false"]],
    composition: node("shell-root", "AppShell", [slot("shell-children", "children (Navbar hidden on /login)")]),
    dependencies: [internal("Navbar (conditional, not rendered on /login)", "Navbar")], usedBy: [["Layout", "Foundation"]], routes: [...authRoutes("Layout"), ["/explorer", "Layout"]],
  },
  {
    id: "auth-content", name: "AuthContent", category: "Shared", owner: "Auth", source: auth + "AuthContent.tsx", visibility: "Public",
    description: "Responsive authentication grid, artwork, main landmark, content slot and localized footer.",
    props: [["children", "ReactNode", "Yes", "None"], ["fitViewport", "boolean", "No", "false"]],
    composition: node("auth-root", "AuthContent", [node("auth-main", "main", [node("auth-artwork", "Artwork (desktop only)"), slot("auth-children", "children: Form")]), node("auth-footer", "Footer")]),
    dependencies: [internal("Artwork", "Auth"), internal("Footer", "Auth")], usedBy: [["Login", "Features"], ["Onboarding", "Features"], ["OnboardingStatus", "Features"]], routes: authRoutes("Authentication feature"),
  },
  {
    id: "auth-artwork", name: "Artwork", category: "Shared", owner: "Auth", source: auth + "Artwork.tsx", visibility: "Public",
    description: "Decorative desktop artwork with pointer-driven motion and reduced-motion guard.",
    props: [], composition: node("art-root", "Artwork", [node("art-image", "Image (next/image)"), slot("art-decoration", "Decorative layers and stickers")]),
    dependencies: [["Image", "next/image", "External"], ["image-template.jpg", "public/login", "Asset"]], usedBy: [["AuthContent", "Shared"]], routes: authRoutes("AuthContent"),
  },
  {
    id: "auth-footer", name: "Footer", category: "Shared", owner: "Auth", source: auth + "Footer/Footer.tsx", visibility: "Public",
    description: "Localized informational dialogs and global theme toggle.",
    props: [["locale", '"id" | "en"', "No", '"id"']],
    composition: node("footer-root", "Footer", [node("footer-dialog", "InformationDialog (per information item)"), node("footer-theme", "Button (theme toggle)")]),
    dependencies: [internal("InformationDialog", "Auth/Footer"), ["Button", "react-aria-components", "External"], hook("useTheme", "ThemeProvider"), ["information / englishInformation", "information.data.ts", "Data"]], usedBy: [["AuthContent", "Shared"]], routes: authRoutes("AuthContent"),
  },
  {
    id: "auth-information-dialog", name: "InformationDialog", category: "Shared", owner: "Auth/Footer", source: auth + "Footer/InformationDialog.tsx", visibility: "Private",
    description: "Private informational dialog used by Auth Footer.",
    props: [["title", "InformationItem['title']", "Yes", "None"], ["description", "InformationItem['description']", "Yes", "None"], ["closeLabel", "string", "Yes", "None"]],
    composition: node("info-root", "InformationDialog", [node("info-trigger", "DialogTrigger", [node("info-button", "AriaButton"), node("info-dialog", "Dialog", [node("info-heading", "Heading"), node("info-content", "Content"), node("info-actions", "ButtonGroup / Button")])])]),
    dependencies: [spectrum("Dialog / DialogTrigger / Heading / Content / ButtonGroup / Button"), ["AriaButton", "react-aria-components", "External"]], usedBy: [["Auth/Footer", "Shared"]], routes: authRoutes("AuthContent / Footer"),
  },
  {
    id: "auth-panel", name: "Panel", category: "Shared", owner: "Auth", source: auth + "Panel.tsx", visibility: "Public",
    description: "Shared labelled authentication panel with optional width wrapper.",
    props: [["children", "ReactNode", "Yes", "None"], ["labelledBy", "string", "Yes", "None"], ["className", "string", "No", '""'], ["wrapped", "boolean", "No", "false"]],
    composition: node("panel-root", "Panel", [slot("panel-wrap", "Optional wrapper"), node("panel-section", "section", [slot("panel-children", "children")])]),
    dependencies: [], usedBy: [["Login/Form", "Features"], ["Onboarding/Form", "Features"], ["Onboarding/Status", "Features"]], routes: authRoutes("Feature form or status"),
  },
  {
    id: "auth-form-header", name: "FormHeader", category: "Shared", owner: "Auth", source: auth + "FormHeader.tsx", visibility: "Public",
    description: "Shared authentication logo, heading and optional description with theme-aware logo.",
    props: [["headingId", "string", "Yes", "None"], ["title", "string", "Yes", "None"], ["description", "string", "No", "None"], ["spacing", '"compact" | "default"', "No", '"default"']],
    composition: node("header-root", "FormHeader", [node("header-logo", "Image"), slot("header-title", "h1"), slot("header-description", "Description (optional)")]),
    dependencies: [["Image", "next/image", "External"], hook("useTheme", "ThemeProvider")], usedBy: [["Login/Form", "Features"], ["Onboarding/Form", "Features"]], routes: formHeaderRoutes,
  },
  {
    id: "login", name: "Login", category: "Features", owner: "Login", source: login + "Login.tsx", visibility: "Public",
    description: "Login feature composition; passes its private Form into AuthContent with fitViewport.",
    props: [], composition: node("login-root", "Login", [node("login-auth", "AuthContent (fitViewport)", [node("login-form", "Form (children slot)")])]),
    dependencies: [internal("AuthContent", "Auth"), internal("Form", "Login")], usedBy: [], routes: loginRoute("page.tsx"),
  },
  {
    id: "login-form", name: "Form", category: "Features", owner: "Login", source: login + "Form/Form.tsx", visibility: "Private",
    description: "Login form composition. useLoginForm owns validation and submits to Laravel on the login route.",
    props: [], composition: node("form-root", "Form", [node("form-panel", "Panel", [node("form-header", "FormHeader"), node("form-controls", "form", [node("form-username", "UsernameStep"), node("form-password", "PasswordStep"), node("form-submit", "Button"), slot("form-notice", "Status notice (conditional)")]), node("form-divider", "Divider"), node("form-support", "LoginSupport")])]),
    dependencies: [internal("Panel / FormHeader", "Auth"), internal("UsernameStep / PasswordStep / LoginSupport", "Login/Form"), hook("useLoginForm", "Login/Form"), hook("useAuthViewport", "Auth"), spectrum("Button / Divider")], usedBy: [["Login", "Features"], ["LoginFormPreview (playground wrapper)", "Features"]], routes: [...loginRoute("Login"), ["/playground/components", "LoginFormPreview"]],
  },
  {
    id: "login-username-step", name: "UsernameStep", category: "Features", owner: "Login/Form", source: login + "Form/UsernameStep.tsx", visibility: "Private",
    description: "Controlled username field with error, autocomplete and responsive size.",
    props: [["username", "string", "Yes", "None"], ["error", "string", "Yes", "None"], ["size", '"M" | "L"', "Yes", "None"], ["onUsernameChange", cb, "Yes", "None"]],
    composition: node("username-root", "UsernameStep", [node("username-field", "TextField")]),
    dependencies: [spectrum("TextField")], usedBy: [["Login/Form", "Features"]], routes: [...loginRoute("Login / Form"), ["/playground/components", "LoginFormPreview / Form"]],
  },
  {
    id: "login-password-step", name: "PasswordStep", category: "Features", owner: "Login/Form", source: login + "Form/PasswordStep.tsx", visibility: "Private",
    description: "Controlled password field and visibility checkbox, disabled while submission is pending.",
    props: [["password", "string", "Yes", "None"], ["visible", "boolean", "Yes", "None"], ["pending", "boolean", "Yes", "None"], ["error", "string", "Yes", "None"], ["size", '"M" | "L"', "Yes", "None"], ["onPasswordChange", cb, "Yes", "None"], ["onVisibilityChange", boolCb, "Yes", "None"]],
    composition: node("password-root", "PasswordStep", [node("password-field", "TextField"), node("password-checkbox", "Checkbox")]),
    dependencies: [spectrum("TextField"), spectrum("Checkbox")], usedBy: [["Login/Form", "Features"]], routes: [...loginRoute("Login / Form"), ["/playground/components", "LoginFormPreview / Form"]],
  },
  {
    id: "login-support", name: "LoginSupport", category: "Features", owner: "Login/Form", source: login + "Form/LoginSupport/LoginSupport.tsx", visibility: "Private",
    description: "Opens the sign-in issue dialog and owns its local submitted state.",
    props: [], composition: node("support-root", "LoginSupport", [node("support-trigger", "DialogTrigger", [node("support-link", "Link"), node("support-dialog", "Dialog", [node("support-form", "SupportForm")])])]),
    dependencies: [spectrum("Dialog / DialogTrigger"), spectrum("Link"), internal("SupportForm", "Login/Form/LoginSupport")], usedBy: [["Login/Form", "Features"]], routes: [...loginRoute("Login / Form"), ["/playground/components", "LoginFormPreview / Form"]],
  },
  {
    id: "login-support-form", name: "SupportForm", category: "Features", owner: "Login/Form/LoginSupport", source: login + "Form/LoginSupport/SupportForm.tsx", visibility: "Private",
    description: "Issue report dialog content; displays a local confirmation without sending contact data.",
    props: [["close", "() => void", "Yes", "None"], ["submitted", "boolean", "Yes", "None"], ["onSubmit", "() => void", "Yes", "None"], ["formId", "string", "Yes", "None"]],
    composition: node("support-form-root", "SupportForm", [node("support-form-heading", "Heading"), node("support-form-content", "Content", [node("support-form-fields", "form (before submission)", [node("support-form-description", "TextArea"), node("support-form-email", "TextField (email)"), node("support-form-phone", "TextField (WhatsApp)")]), slot("support-form-status", "Status notice (after submission)")]), node("support-form-actions", "ButtonGroup / Button")]),
    dependencies: [spectrum("Heading / Content / ButtonGroup / Button"), spectrum("TextArea"), spectrum("TextField")], usedBy: [["LoginSupport", "Features"]], routes: [...loginRoute("Login / Form / LoginSupport"), ["/playground/components", "LoginFormPreview / Form / LoginSupport"]],
  },
];

export const loginComposition: readonly CompositionNode[] = [
  node("route-login", "/login (page.tsx)", [
    node("route-layout", "Layout (content-only)", [
      node("route-shell", "AppShell (hideNavbar)", [
        node("route-feature", "Login", [
          node("route-auth", "AuthContent (fitViewport)", [
            node("route-art", "Artwork (desktop only)"),
            node("route-form", "Form", [
              node("route-panel", "Panel", [
                node("route-header", "FormHeader"),
                node("route-username", "UsernameStep"),
                node("route-password", "PasswordStep"),
                node("route-support", "LoginSupport", [node("route-support-form", "SupportForm (dialog)")]),
              ]),
            ]),
            node("route-footer", "Footer", [node("route-info", "InformationDialog (dialog per item)")]),
          ]),
        ]),
      ]),
    ]),
  ]),
];

export function expandedKeys(nodes: readonly CompositionNode[]): string[] {
  return nodes.flatMap(item => item.children?.length ? [item.id, ...expandedKeys(item.children)] : []);
}

export function componentTables(record: ComponentRecord): Record<"public-api" | "dependencies" | "used-by" | "used-in-routes", ExplorerTableProps> {
  type ColumnSpec = readonly [label: string, width?: `${number}fr`];
  const table = (id: string, title: string, description: string, columns: readonly ColumnSpec[], values: readonly (readonly string[])[], emptyMessage: string): ExplorerTableProps => ({
    headingId: record.id + "-" + id, title, description,
    columns: columns.map(([label, width], index) => ({ id: String(index), label, width })),
    rows: values.map((value, index) => ({ id: String(index), cells: Object.fromEntries(value.map((cell, col) => [String(col), cell])) })),
    emptyMessage,
  });
  return {
    "public-api": table("api", "Props", (record.visibility === "Private" ? "Internal props contract; not a public module export. " : "Component props contract. ") + "Source: " + record.source + ".", [["Prop", "2fr"], ["Type", "2fr"], ["Required"], ["Default"]], record.props, "No declared props"),
    dependencies: table("dependencies", "Dependencies", "Direct component, hook and asset dependencies relevant to /login.", [["Dependency", "2fr"], ["Source", "2fr"], ["Type"]], record.dependencies, "No component dependencies"),
    "used-by": table("used-by", "Component references", "Verified consumers in the inspected scope; not a repository-wide reverse index.", [["Component", "2fr"], ["Category"]], record.usedBy, "No component consumer in inspected scope; see route references"),
    "used-in-routes": table("routes", "Route references", "Verified route references from this audit; not exhaustive.", [["Route"], ["Through", "2fr"]], record.routes, "No verified route references"),
  };
}

export const loginOrganization: ExplorerTableProps = {
  headingId: "login-organization", title: "Organization review",
  description: "Static architecture review at source revision " + loginSourceRevision.slice(0, 7) + ". Runtime validation and production readiness are outside this status.",
  columns: [{ id: "area", label: "Area" }, { id: "finding", label: "Finding", width: "3fr" }],
  rows: [
    { id: "entry", cells: { area: "Route entry", finding: "Thin page: metadata, Layout variant and Login composition only." } },
    { id: "frame", cells: { area: "App Frame", finding: "content-only; Navbar, AppSideNav and ContentArea are not rendered." } },
    { id: "ownership", cells: { area: "Ownership", finding: "Auth owns shared layout; Login owns form, fields, support and local state." } },
    { id: "state", cells: { area: "State / integration", finding: "useLoginForm validates required fields, submits to the Portal login API, and routes by the session state. Playground submissions remain local." } },
    { id: "support", cells: { area: "Support", finding: "Issue report is a local simulation; no ticket or contact data transmitted." } },
    { id: "a11y", cells: { area: "Responsive / accessibility", finding: "Labelled fields, status announcements and reduced-motion guard present in source. Runtime keyboard and mobile behavior not verified." } },
    { id: "naming", cells: { area: "Naming", finding: "Form, Footer and Panel are scoped by ownership. UsernameStep and PasswordStep render together; Step naming may warrant separate review." } },
    { id: "result", cells: { area: "Conclusion", finding: "Organized in static route composition; not a production or authentication approval." } },
  ], emptyMessage: "No review findings",
};
