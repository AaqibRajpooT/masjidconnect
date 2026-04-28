# Accessibility Fix - Sheet Component

## Issue
The `SheetContent` component (which uses Radix UI's Dialog primitive) was missing a required `DialogTitle` for screen reader accessibility. This caused console errors and failed WCAG accessibility standards.

## Error Message
```
`DialogContent` requires a `DialogTitle` for the component to be accessible for screen reader users.
If you want to hide the `DialogTitle`, you can wrap it with our VisuallyHidden component.
```

## Solution

### 1. Created VisuallyHidden Component
Created a new utility component at `components/ui/visually-hidden.tsx` that hides content visually while keeping it accessible to screen readers:

```tsx
export function VisuallyHidden({
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      style={{
        position: 'absolute',
        border: 0,
        width: '1px',
        height: '1px',
        padding: 0,
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        wordWrap: 'normal',
      }}
      {...props}
    >
      {children}
    </span>
  )
}
```

### 2. Updated All Layout Files
Added `SheetTitle` wrapped in `VisuallyHidden` to all admin panel layouts:

#### Files Updated:
- `app/admin/layout.tsx` - Admin Navigation Menu
- `app/super-admin/layout.tsx` - Super Admin Navigation Menu
- `app/shura/layout.tsx` - Shura Navigation Menu
- `app/imam/layout.tsx` - Imam Navigation Menu

#### Example Implementation:
```tsx
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@/components/ui/visually-hidden";

// In the component:
<Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
  <SheetContent
    side="left"
    className="w-64 bg-sidebar p-0 text-sidebar-foreground"
  >
    <VisuallyHidden>
      <SheetTitle>Admin Navigation Menu</SheetTitle>
    </VisuallyHidden>
    <SidebarContent pathname={pathname} isSuperAdmin={isSuperAdmin} />
  </SheetContent>
</Sheet>
```

## Benefits

### Accessibility Improvements
1. **Screen Reader Support**: Screen reader users can now understand the purpose of the sheet/dialog
2. **WCAG Compliance**: Meets WCAG 2.1 Level A requirements for accessible names
3. **Semantic HTML**: Proper dialog structure with title element
4. **No Visual Impact**: Title is hidden visually but available to assistive technologies

### Technical Benefits
1. **No Console Errors**: Eliminates accessibility warnings in development
2. **Build Success**: Application builds without errors
3. **Reusable Component**: VisuallyHidden can be used throughout the app
4. **Standards Compliant**: Follows Radix UI best practices

## Testing

### Screen Reader Testing
Test with popular screen readers:
- **NVDA** (Windows)
- **JAWS** (Windows)
- **VoiceOver** (macOS/iOS)
- **TalkBack** (Android)

### Expected Behavior
When a user opens the mobile navigation menu:
1. Screen reader announces the dialog/sheet opening
2. Screen reader reads the title (e.g., "Admin Navigation Menu")
3. User can navigate through menu items
4. Screen reader announces when dialog closes

## Related Standards

- **WCAG 2.1**: Success Criterion 4.1.2 (Name, Role, Value)
- **ARIA**: Dialog role requires accessible name
- **Radix UI**: Dialog primitive accessibility requirements

## Future Considerations

1. Consider adding `SheetDescription` for more context
2. Ensure all Sheet usages across the app have proper titles
3. Regular accessibility audits with automated tools
4. User testing with actual screen reader users

## References

- [Radix UI Dialog Documentation](https://radix-ui.com/primitives/docs/components/dialog)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
