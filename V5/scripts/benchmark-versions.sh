#!/bin/bash

# Function to run benchmark for a specific version
run_benchmark() {
    version=$1
    echo "Running benchmark for @gorhom/bottom-sheet@$version"

    # Install specific version
    yarn add @gorhom/bottom-sheet@$version

    # Handle reanimated version for v3
    if [ "$version" = "3.4.1" ]; then
        echo "Installing react-native-reanimated@2.14.4 for bottom-sheet v3..."
        yarn add react-native-reanimated@2.14.4
    else
        echo "Installing latest react-native-reanimated for bottom-sheet v4+..."
        yarn add react-native-reanimated@latest
    fi

    # Build Android release
    echo "Building Android release..."
    cd V5
    ./gradlew assembleRelease
    cd ..

    # Install the release build
    echo "Installing release build..."
    adb install -r V5/app/build/outputs/apk/release/app-release.apk

    # Create version-specific results directory
    RESULTS_DIR="marco_Reports/v$version"
    mkdir -p "$RESULTS_DIR"

    # Run Maestro tests and generate reports
    echo "Running Maestro tests..."

    # Run simple bottom sheet test
    echo "Running simple bottom sheet test..."
    adb logcat -c  # Clear logs before test
    maestro test maestro/simple-benchmark.yml
    yarn marco generate --platform V5
    cp marco_Reports/report.json "$RESULTS_DIR/simple-report.json"

    # Run complex bottom sheet test
    echo "Running complex bottom sheet test..."
    adb logcat -c  # Clear logs before test
    maestro test maestro/complex-benchmark.yml
    yarn marco generate --platform V5
    cp marco_Reports/report.json "$RESULTS_DIR/complex-report.json"

    # Clean up
    yarn cache clean
    adb uninstall com.gorhombottomsheetbenchmark

    echo "Completed testing for version $version"
    echo "Results saved in $RESULTS_DIR"
    echo "Press any key to continue to next version..."
    read -n 1
}

# Create main results directory
mkdir -p marco_Reports

# Run benchmarks for each version
echo "Starting benchmarks for different versions of @gorhom/bottom-sheet"
echo "Results will be saved in marco_Reports directory"

# Version 3
run_benchmark "3.4.1"

# Version 4
run_benchmark "4.4.5"

# Version 5 (current)
run_benchmark "5.1.5"

echo "All benchmarks completed!"
echo "Results are available in marco_Reports directory"
