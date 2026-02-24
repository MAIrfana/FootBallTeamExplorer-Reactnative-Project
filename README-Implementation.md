** To Run Code **
--> npm install 
--> npx expo start -c 
--> Press "a" for android
--> Press "i" for ios

** Fix errors to run code **

--> Ctrl + C
---> Run this from your project root:
watchman watch-del-all || true
rm -rf node_modules
rm -rf package-lock.json
rm -rf yarn.lock
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-map-*
npm cache clean --force

--> npm install

--> npx expo start -c


*** Project Component Structure ***

--> Separated orchestration logic (App) from presentational components (TeamCard, FilterBar, DistanceModal) to improve readability, testability, and reuse.

--> Kept UI components stateless where possible and passed data/actions via props.

** State Management

--> Used local React state (useState) since the app scope is small and does not justify global state libraries.

--> Stored filtered results as derived state to keep render logic simple and predictable.

** Data Fetching & Error Handling

--> Handled paginated API responses to ensure complete data retrieval.

--> Implemented loading and error states to provide clear user feedback during network failures.

** Filtering Approach

--> Centralized filtering logic in the main container to avoid duplicated logic across components.

--> Used controlled inputs to keep filter behavior consistent and debuggable.

** Location & Distance Calculation

--> Requested location permissions explicitly and handled denial cases gracefully.

--> Isolated distance calculation logic into a reusable utility using the Haversine formula.

** Code Style & Maintainability

--> Avoided over-engineering and unnecessary abstractions.

--> Added intent-based comments to explain design decisions and trade-offs.

** UX Considerations

--> Used a modal for distance display to keep the main list uncluttered.

--> Optimized layout and formatting for mobile readability.