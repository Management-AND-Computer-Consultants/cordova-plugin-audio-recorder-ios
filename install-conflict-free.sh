#!/bin/bash

# Conflict-Free Audio Recorder Plugin Installation Script
# This script ensures the plugin installs without any dependency conflicts

set -e

echo "🎵 Installing Conflict-Free Audio Recorder Plugin..."
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in a Cordova project
if [ ! -f "config.xml" ]; then
    print_error "This doesn't appear to be a Cordova project (no config.xml found)"
    print_error "Please run this script from your Cordova project root directory"
    exit 1
fi

# Check if Cordova CLI is installed
if ! command -v cordova &> /dev/null; then
    print_error "Cordova CLI is not installed or not in PATH"
    print_error "Please install Cordova CLI: npm install -g cordova"
    exit 1
fi

print_status "Checking current project setup..."

# Check if iOS platform is installed
if [ ! -d "platforms/ios" ]; then
    print_warning "iOS platform not found, adding it..."
    cordova platform add ios
fi

# Remove existing plugin if it exists
print_status "Removing existing audio recorder plugin if present..."
cordova plugin remove cordova-plugin-audio-recorder 2>/dev/null || true

# Clean the project
print_status "Cleaning project..."
cordova clean ios

# Remove and re-add iOS platform to ensure clean state
print_status "Reinstalling iOS platform for clean state..."
cordova platform remove ios
cordova platform add ios

# Get the plugin directory (assuming this script is in the plugin directory)
PLUGIN_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
print_status "Plugin directory: $PLUGIN_DIR"

# Add the plugin
print_status "Adding conflict-free audio recorder plugin..."
cordova plugin add "$PLUGIN_DIR"

# Check if plugin was added successfully
if cordova plugin ls | grep -q "cordova-plugin-audio-recorder"; then
    print_success "Plugin added successfully!"
else
    print_error "Failed to add plugin"
    exit 1
fi

# Build the project
print_status "Building iOS project..."
cordova build ios

if [ $? -eq 0 ]; then
    print_success "Build completed successfully!"
else
    print_error "Build failed!"
    print_warning "This might be due to Xcode issues or missing dependencies"
    print_warning "Try opening the project in Xcode and building manually"
    exit 1
fi

# Check for common issues
print_status "Checking for potential issues..."

# Check if AVFoundation is available in the project
if grep -q "AVFoundation" "platforms/ios/*.xcodeproj/project.pbxproj" 2>/dev/null; then
    print_success "AVFoundation framework detected in project"
else
    print_warning "AVFoundation framework not detected - this is normal for conflict-free plugin"
    print_warning "The plugin will use runtime detection instead"
fi

# Check for duplicate symbols
if grep -q "duplicate symbol" "platforms/ios/build.log" 2>/dev/null; then
    print_error "Duplicate symbols detected in build log"
    print_warning "This might indicate framework conflicts"
else
    print_success "No duplicate symbols detected"
fi

print_success "Installation completed!"
echo ""
echo "🎉 Next steps:"
echo "1. Open your project in Xcode: open platforms/ios/*.xcworkspace"
echo "2. If you get any framework linking errors, manually add AVFoundation.framework in Xcode"
echo "3. Build and run your project"
echo "4. Test the plugin using the test file: www/test-plugin.html"
echo ""
echo "📖 For troubleshooting, see: $PLUGIN_DIR/TROUBLESHOOTING.md"
echo "📖 For usage examples, see: $PLUGIN_DIR/README.md"
